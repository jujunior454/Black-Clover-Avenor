-- BLACK CLOVER AVENOR — schéma MySQL / MariaDB
-- Import : mysql -u <user> -p <database> < schema.sql

CREATE TABLE IF NOT EXISTS users (
  steamid       CHAR(17)     NOT NULL PRIMARY KEY,
  name          VARCHAR(255) NULL,
  avatar        VARCHAR(512) NULL,
  role          ENUM('user','admin') NOT NULL DEFAULT 'user',
  created_at    DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  last_login_at DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

CREATE TABLE IF NOT EXISTS candidatures (
  id             INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
  steamid        CHAR(17)     NOT NULL,
  pseudo_rp      VARCHAR(64)  NOT NULL,
  age            VARCHAR(3)   NOT NULL,
  experience     TEXT         NOT NULL,
  disponibilites VARCHAR(500) NOT NULL,
  motivation     TEXT         NOT NULL,
  status         ENUM('pending','accepted','refused') NOT NULL DEFAULT 'pending',
  admin_note     VARCHAR(1000) NULL,
  created_at     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP,
  updated_at     DATETIME     NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  CONSTRAINT fk_candidatures_user FOREIGN KEY (steamid) REFERENCES users (steamid),
  INDEX idx_candidatures_status (status),
  INDEX idx_candidatures_steamid (steamid)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;
