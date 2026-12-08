// ============================================================================
// [MÔN 3: BACK-END IN4533] Program.cs — Cấu hình Pipeline 6 Trạm Chuẩn RESTful
// CORS -> Rate Limiting -> RFC 9457 Middleware -> JWT Auth -> Controllers -> Swagger
// ============================================================================
using System.Text;
using System.Threading.RateLimiting;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.AspNetCore.RateLimiting;
using Microsoft.IdentityModel.Tokens;
using Microsoft.EntityFrameworkCore;
using WordFarm.API.Middleware;
using WordFarm.Infrastructure.Persistence;
using WordFarm.Infrastructure.Security;

var builder = WebApplication.CreateBuilder(args);

// 1. Nạp dịch vụ lõi (Clean Architecture DI + PostgreSQL + Cache-Aside)
builder.Services.AddWordFarmCore(builder.Configuration);
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// 2. Cấu hình CORS cho FrontEnd React Vite (Môn 1)
builder.Services.AddCors(opt => opt.AddPolicy("PixelFrontEnd", p =>
    p.WithOrigins("http://localhost:5173", "http://localhost:5174", "http://localhost:5175", "http://localhost:5176", "http://127.0.0.1:5173", "http://127.0.0.1:5175")
     .AllowAnyHeader().AllowAnyMethod()));

// 3. Cấu hình Rate Limiter chống spam đăng nhập Brute-Force (429 Too Many Requests)
builder.Services.AddRateLimiter(opt =>
{
    opt.RejectionStatusCode = StatusCodes.Status429TooManyRequests;
    opt.AddFixedWindowLimiter("auth", o => { o.PermitLimit = 30; o.Window = TimeSpan.FromMinutes(1); });
});

// 4. Xác thực JWT Bearer Stateless (ClockSkew = Zero)
var jwtSecret = builder.Configuration["Jwt:Secret"] ?? "WordFarm_Pixel2DST_SuperSecretKey_IN4533_IN4211_2026_Min32Chars!";
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(opt =>
    {
        opt.TokenValidationParameters = new TokenValidationParameters
        {
            ValidateIssuer = true,
            ValidateAudience = true,
            ValidateLifetime = true,
            ValidateIssuerSigningKey = true,
            ValidIssuer = builder.Configuration["Jwt:Issuer"] ?? "WordFarmPixel2D.API",
            ValidAudience = builder.Configuration["Jwt:Audience"] ?? "WordFarmPixel2D.Client",
            IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSecret)),
            ClockSkew = TimeSpan.Zero
        };
    });

var app = builder.Build();

// Tự động đảm bảo bảng & nạp 100 từ vựng khi kết nối DB sẵn sàng
using (var scope = app.Services.CreateScope())
{
    var db = scope.ServiceProvider.GetService<WordFarmDbContext>();
    if (db != null)
    {
        try
        {
            await db.Database.EnsureCreatedAsync();
            if (db.Database.IsNpgsql())
            {
                await db.Database.ExecuteSqlRawAsync(
                    "ALTER TABLE hero_profiles ADD COLUMN IF NOT EXISTS unlocked_roles_json TEXT NOT NULL DEFAULT '[\"Farmer\"]';");
            }
            await VocabDbSeeder.SeedAsync(db);

            // Tự động tạo tài khoản test full (testfull / password123) ở môi trường Development
            if (app.Environment.IsDevelopment() && !await db.Users.AnyAsync(u => u.Username.ToLower() == "testfull"))
            {
                var hasher = scope.ServiceProvider.GetRequiredService<WordFarm.Domain.Interfaces.IPasswordHasher>();
                var testUser = WordFarm.Domain.Entities.User.Create("testfull", hasher.Hash("password123"));
                var testHero = WordFarm.Domain.Entities.HeroProfile.CreateDefault(testUser.Id, "Test Full");
                testHero.AddGold(99679); // 320 + 99679 = 99999G
                testHero.AddExp(950);    // Lv.10, 50 EXP
                for (int st = 1; st < 10; st++) testHero.UnlockNextStage(st); // Mở đủ 10 màn
                testHero.SetUnlockedRolesJson("[\"Farmer\",\"Ranger\",\"Assassin\",\"Paladin\",\"Mage\"]");
                testHero.SetLoadoutJson("[\"pumpkin\",\"watermelon\",\"potato\"]");
                testHero.SetActiveBagJson("[\"angel_wings_elixir\",\"crimson_fire_bomb\",\"piercing_arrow\",\"frost_freeze_vial\",\"blood_rage_flask\",\"master_quill_ink\"]");

                db.Users.Add(testUser);
                db.HeroProfiles.Add(testHero);
                db.FarmPlots.AddRange(Enumerable.Range(0, 16).Select(i => WordFarm.Domain.Entities.FarmPlot.CreateEmpty(testUser.Id, i)));
                foreach (var cropKey in WordFarm.Domain.ValueObjects.GameCatalogs.Crops.Keys)
                    db.CropInventories.Add(WordFarm.Domain.Entities.CropInventory.Create(testUser.Id, cropKey, seeds: 20, produce: 20));
                foreach (var itemCode in WordFarm.Domain.ValueObjects.GameCatalogs.CombatItems.Keys)
                    db.BackpackItems.Add(WordFarm.Domain.Entities.BackpackItem.Create(testUser.Id, itemCode, 10));
                for (int vid = 1; vid <= 10; vid++)
                    db.UserVocabProgress.Add(WordFarm.Domain.Entities.UserVocabProgress.Create(testUser.Id, vid, WordFarm.Domain.Enums.VocabMastery.Mastered));
                for (int vid = 11; vid <= 15; vid++)
                    db.UserVocabProgress.Add(WordFarm.Domain.Entities.UserVocabProgress.Create(testUser.Id, vid, WordFarm.Domain.Enums.VocabMastery.NeedReview));

                await db.SaveChangesAsync();
                Console.WriteLine("[Seed] Đã tạo tài khoản full test: testfull / password123 (99,999G, Lv.10, 5 Roles, 24 Items, 10 Màn).");
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine($"[DB Warning] Chưa kết nối được PostgreSQL: {ex.Message}");
        }
    }
}

app.UseSwagger();
app.UseSwaggerUI();
app.UseCors("PixelFrontEnd");
app.UseRateLimiter();
app.UseMiddleware<GlobalExceptionMiddleware>(); // Bắt mọi lỗi Domain -> RFC 9457
app.UseAuthentication();
app.UseAuthorization();
app.MapControllers();

app.Run();
