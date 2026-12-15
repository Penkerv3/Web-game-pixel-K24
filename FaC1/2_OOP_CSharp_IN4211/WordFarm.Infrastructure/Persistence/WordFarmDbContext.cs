// ============================================================================
// [MÔN 3: BACK-END IN4533] WordFarmDbContext — Ánh xạ EF Core <-> PostgreSQL 3NF
// Cấu hình Fluent API chuẩn xác từng bảng, khóa kép, enum string & JSONB!
// ============================================================================
using Microsoft.EntityFrameworkCore;
using WordFarm.Domain.Entities;

namespace WordFarm.Infrastructure.Persistence;

public class WordFarmDbContext : DbContext
{
    public WordFarmDbContext(DbContextOptions<WordFarmDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();
    public DbSet<HeroProfile> HeroProfiles => Set<HeroProfile>();
    public DbSet<FarmPlot> FarmPlots => Set<FarmPlot>();
    public DbSet<CropInventory> CropInventories => Set<CropInventory>();
    public DbSet<BackpackItem> BackpackItems => Set<BackpackItem>();
    public DbSet<VocabularyWord> VocabularyWords => Set<VocabularyWord>();
    public DbSet<UserVocabProgress> UserVocabProgress => Set<UserVocabProgress>();
    public DbSet<SeenMonster> SeenMonsters => Set<SeenMonster>();
    public DbSet<BattleSession> BattleSessions => Set<BattleSession>();
    public DbSet<PlayerCloudState> PlayerCloudStates => Set<PlayerCloudState>();
    public DbSet<ActiveSession> ActiveSessions => Set<ActiveSession>();
    public DbSet<GameAdminConfig> GameAdminConfigs => Set<GameAdminConfig>();
    public DbSet<AdminAuditLog> AdminAuditLogs => Set<AdminAuditLog>();
    public DbSet<GiftCode> GiftCodes => Set<GiftCode>();
    public DbSet<GiftCodeRedemption> GiftCodeRedemptions => Set<GiftCodeRedemption>();
    public DbSet<EmailOtpCode> EmailOtpCodes => Set<EmailOtpCode>();

    protected override void OnModelCreating(ModelBuilder mb)
    {
        // 1. users
        mb.Entity<User>(e =>
        {
            e.ToTable("users");
            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasColumnName("id");
            e.Property(x => x.Username).HasColumnName("username").HasMaxLength(32).IsRequired();
            e.Property(x => x.Email).HasColumnName("email").HasMaxLength(120);
            e.Property(x => x.PasswordHash).HasColumnName("password_hash").IsRequired();
            e.Property(x => x.CreatedAtUtc).HasColumnName("created_at_utc");
        });

        // 2. refresh_tokens
        mb.Entity<RefreshToken>(e =>
        {
            e.ToTable("refresh_tokens");
            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasColumnName("id");
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.Token).HasColumnName("token").IsRequired();
            e.Property(x => x.ExpiresAtUtc).HasColumnName("expires_at_utc");
            e.Property(x => x.IsRevoked).HasColumnName("is_revoked");
            e.Property(x => x.SessionId).HasColumnName("session_id");
        });

        // 3. hero_profiles
        mb.Entity<HeroProfile>(e =>
        {
            e.ToTable("hero_profiles");
            e.HasKey(x => x.UserId);
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.DisplayName).HasColumnName("display_name").HasMaxLength(32);
            e.Property(x => x.Role).HasColumnName("role").HasConversion<string>().HasMaxLength(16);
            e.Property(x => x.UnlockedRolesJson).HasColumnName("unlocked_roles_json");
            e.Property(x => x.Level).HasColumnName("level");
            e.Property(x => x.Exp).HasColumnName("exp");
            e.Property(x => x.Gold).HasColumnName("gold");
            e.Property(x => x.UnlockedStage).HasColumnName("unlocked_stage");
            e.Property(x => x.ScarecrowHp).HasColumnName("scarecrow_hp");
            e.Property(x => x.LoadoutJson).HasColumnName("loadout_json");
            e.Property(x => x.ActiveBagJson).HasColumnName("active_bag_json");
            e.Property(x => x.PosX).HasColumnName("pos_x");
            e.Property(x => x.PosY).HasColumnName("pos_y");
            e.Property(x => x.Facing).HasColumnName("facing").HasMaxLength(16);
            e.Property(x => x.UpdatedAtUtc).HasColumnName("updated_at_utc");
        });

        // 4. farm_plots (khóa kép user_id + plot_index)
        mb.Entity<FarmPlot>(e =>
        {
            e.ToTable("farm_plots");
            e.HasKey(x => new { x.UserId, x.PlotIndex });
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.PlotIndex).HasColumnName("plot_index");
            e.Property(x => x.CropKey).HasColumnName("crop_key").HasMaxLength(24);
            e.Property(x => x.State).HasColumnName("state").HasConversion<string>().HasMaxLength(16);
            e.Property(x => x.IsWatered).HasColumnName("is_watered");
            e.Property(x => x.PlantedAtUtc).HasColumnName("planted_at_utc");
            e.Property(x => x.MatureAtUtc).HasColumnName("mature_at_utc");
            e.Property(x => x.PestPausedAtUtc).HasColumnName("pest_paused_at_utc");
        });

        // 5. crop_inventories
        mb.Entity<CropInventory>(e =>
        {
            e.ToTable("crop_inventories");
            e.HasKey(x => new { x.UserId, x.CropKey });
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.CropKey).HasColumnName("crop_key").HasMaxLength(24);
            e.Property(x => x.SeedQty).HasColumnName("seed_qty");
            e.Property(x => x.ProduceQty).HasColumnName("produce_qty");
        });

        // 6. backpack_items
        mb.Entity<BackpackItem>(e =>
        {
            e.ToTable("backpack_items");
            e.HasKey(x => new { x.UserId, x.ItemCode });
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.ItemCode).HasColumnName("item_code").HasMaxLength(36);
            e.Property(x => x.Quantity).HasColumnName("quantity");
        });

        // 7. vocab_words (100 từ nông sản)
        mb.Entity<VocabularyWord>(e =>
        {
            e.ToTable("vocab_words");
            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasColumnName("id").ValueGeneratedNever();
            e.Property(x => x.Word).HasColumnName("word").HasMaxLength(32);
            e.Property(x => x.MeaningVi).HasColumnName("meaning_vi").HasMaxLength(128);
            e.Property(x => x.Category).HasColumnName("category").HasMaxLength(32);
            e.Property(x => x.ClueVi).HasColumnName("clue_vi");
        });

        // 8. user_vocab_progress
        mb.Entity<UserVocabProgress>(e =>
        {
            e.ToTable("user_vocab_progress");
            e.HasKey(x => new { x.UserId, x.VocabId });
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.VocabId).HasColumnName("vocab_id");
            e.Property(x => x.Mastery).HasColumnName("mastery").HasConversion<string>().HasMaxLength(16);
            e.Property(x => x.LastPracticedUtc).HasColumnName("last_practiced_utc");
        });

        // 9. seen_monsters
        mb.Entity<SeenMonster>(e =>
        {
            e.ToTable("seen_monsters");
            e.HasKey(x => new { x.UserId, x.MonsterCode });
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.MonsterCode).HasColumnName("monster_code").HasMaxLength(48);
            e.Property(x => x.FirstSeenUtc).HasColumnName("first_seen_utc");
        });

        // 10. battle_sessions
        mb.Entity<BattleSession>(e =>
        {
            e.ToTable("battle_sessions");
            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasColumnName("id");
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.StageNumber).HasColumnName("stage_number");
            e.Property(x => x.CurrentWave).HasColumnName("current_wave");
            e.Property(x => x.TotalWaves).HasColumnName("total_waves");
            e.Property(x => x.State).HasColumnName("state").HasConversion<string>().HasMaxLength(16);
            e.Property(x => x.GoldEarned).HasColumnName("gold_earned");
            e.Property(x => x.ExpEarned).HasColumnName("exp_earned");
            e.Property(x => x.StartedAtUtc).HasColumnName("started_at_utc");
            e.Property(x => x.FinishedAtUtc).HasColumnName("finished_at_utc");
        });

        // 11. player_cloud_states (Full Cloud Save JSON + Optimistic Concurrency)
        mb.Entity<PlayerCloudState>(e =>
        {
            e.ToTable("player_cloud_states");
            e.HasKey(x => x.UserId);
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.StateVersion).HasColumnName("state_version");
            e.Property(x => x.StateJson).HasColumnName("state_json");
            e.Property(x => x.UpdatedAtUtc).HasColumnName("updated_at_utc");
        });

        // 12. active_sessions (Single Active Session Enforcement)
        mb.Entity<ActiveSession>(e =>
        {
            e.ToTable("active_sessions");
            e.HasKey(x => x.UserId);
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.SessionId).HasColumnName("session_id");
            e.Property(x => x.Username).HasColumnName("username").HasMaxLength(32);
            e.Property(x => x.DeviceLabel).HasColumnName("device_label").HasMaxLength(128);
            e.Property(x => x.IpAddress).HasColumnName("ip_address").HasMaxLength(64);
            e.Property(x => x.CreatedAtUtc).HasColumnName("created_at_utc");
            e.Property(x => x.LastHeartbeatUtc).HasColumnName("last_heartbeat_utc");
            e.Property(x => x.ExpiresAtUtc).HasColumnName("expires_at_utc");
        });

        // 13. game_admin_configs (Cấu hình Admin toàn server: tỷ lệ, giá bán, nhân vật...)
        mb.Entity<GameAdminConfig>(e =>
        {
            e.ToTable("game_admin_configs");
            e.HasKey(x => x.ConfigKey);
            e.Property(x => x.ConfigKey).HasColumnName("config_key").HasMaxLength(32);
            e.Property(x => x.ConfigJson).HasColumnName("config_json");
            e.Property(x => x.UpdatedBy).HasColumnName("updated_by").HasMaxLength(32);
            e.Property(x => x.UpdatedAtUtc).HasColumnName("updated_at_utc");
        });

        // 14. admin_audit_logs (Nhật ký thao tác của Admin)
        mb.Entity<AdminAuditLog>(e =>
        {
            e.ToTable("admin_audit_logs");
            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasColumnName("id");
            e.Property(x => x.AdminUsername).HasColumnName("admin_username").HasMaxLength(32);
            e.Property(x => x.Action).HasColumnName("action").HasMaxLength(48);
            e.Property(x => x.Target).HasColumnName("target").HasMaxLength(64);
            e.Property(x => x.Summary).HasColumnName("summary").HasMaxLength(500);
            e.Property(x => x.IpAddress).HasColumnName("ip_address").HasMaxLength(64);
            e.Property(x => x.CreatedAtUtc).HasColumnName("created_at_utc");
        });

        // 15. gift_codes & 16. gift_code_redemptions
        mb.Entity<GiftCode>(e =>
        {
            e.ToTable("gift_codes");
            e.HasKey(x => x.Code);
            e.Property(x => x.Code).HasColumnName("code").HasMaxLength(32);
            e.Property(x => x.GoldReward).HasColumnName("gold_reward");
            e.Property(x => x.ItemCode).HasColumnName("item_code").HasMaxLength(48);
            e.Property(x => x.ItemQty).HasColumnName("item_qty");
            e.Property(x => x.MaxUses).HasColumnName("max_uses");
            e.Property(x => x.UsedCount).HasColumnName("used_count");
            e.Property(x => x.IsActive).HasColumnName("is_active");
            e.Property(x => x.Note).HasColumnName("note").HasMaxLength(200);
            e.Property(x => x.ExpiresAtUtc).HasColumnName("expires_at_utc");
            e.Property(x => x.CreatedBy).HasColumnName("created_by").HasMaxLength(32);
            e.Property(x => x.CreatedAtUtc).HasColumnName("created_at_utc");
        });

        mb.Entity<GiftCodeRedemption>(e =>
        {
            e.ToTable("gift_code_redemptions");
            e.HasKey(x => new { x.UserId, x.Code });
            e.Property(x => x.UserId).HasColumnName("user_id");
            e.Property(x => x.Code).HasColumnName("code").HasMaxLength(32);
            e.Property(x => x.RedeemedAtUtc).HasColumnName("redeemed_at_utc");
        });

        // 17. email_otp_codes (Mã OTP xác thực đăng ký & khôi phục mật khẩu)
        mb.Entity<EmailOtpCode>(e =>
        {
            e.ToTable("email_otp_codes");
            e.HasKey(x => x.Id);
            e.Property(x => x.Id).HasColumnName("id");
            e.Property(x => x.Email).HasColumnName("email").HasMaxLength(120).IsRequired();
            e.Property(x => x.Purpose).HasColumnName("purpose").HasMaxLength(24).IsRequired();
            e.Property(x => x.Code).HasColumnName("code").HasMaxLength(12).IsRequired();
            e.Property(x => x.ExpiresAtUtc).HasColumnName("expires_at_utc");
            e.Property(x => x.IsUsed).HasColumnName("is_used");
            e.Property(x => x.Attempts).HasColumnName("attempts");
            e.Property(x => x.CreatedAtUtc).HasColumnName("created_at_utc");
        });
    }
}
