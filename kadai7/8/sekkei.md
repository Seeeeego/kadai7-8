## 2. 基本設計

### 1 システム構成・アーキテクチャ
本システムは、一般的なWeb3層構造（フロントエンド、バックエンド、データベース）で構成する。
（※具体的な技術スタックはプロジェクトの選定に合わせて記述してください。例：Next.js + Node.js + PostgreSQLなど）

### 2 画面一覧・画面遷移図（概要）
ユーザーが操作する主な画面の構成。

1. **ダッシュボード / 会議室一覧画面** (`/rooms`) -> 空き状況をタイムラインまたはカレンダーで表示
2. **新規予約画面** (`/reservations/new`)
3. **マイページ / 予約一覧画面** (`/my-page`)
4. **管理者用・会議室管理画面** (`/admin/rooms`)

###　3 データベース論理設計（ER図・テーブル定義）

主要な3つのエンティティ（テーブル）の関係性は以下の通り。
- `Users` (1) ---- (多) `Reservations`
- `Rooms` (1) ---- (多) `Reservations`

#### 3.1 Users（ユーザー情報）
| 物理名 | 論理名 | 型 | 制約 | 備考 |
|---|---|---|---|---|
| `id` | ユーザーID | UUID / INT | PK, Auto Increment | |
| `email` | メールアドレス | VARCHAR(255) | UNIQUE, NOT NULL | |
| `name` | 社員名 | VARCHAR(50) | NOT NULL | |
| `role` | 権限 | VARCHAR(20) | NOT NULL | 'user' または 'admin' |

#### 3.2 Rooms（会議室情報）
| 物理名 | 論理名 | 型 | 制約 | 備考 |
|---|---|---|---|---|
| `id` | 会議室ID | INT | PK, Auto Increment | |
| `name` | 会議室名 | VARCHAR(50) | NOT NULL | 例:「会議室A」 |
| `capacity` | 収容人数 | INT | NOT NULL | |
| `description` | 設備・説明 | TEXT | | 例:「プロジェクター有」 |

#### 3.3 Reservations（予約情報）
| 物理名 | 論理名 | 型 | 制約 | 備考 |
|---|---|---|---|---|
| `id` | 予約ID | UUID / INT | PK, Auto Increment | |
| `user_id` | 予約者ID | INT | FK (Users.id), NOT NULL | |
| `room_id` | 会議室ID | INT | FK (Rooms.id), NOT NULL | |
| `start_at` | 開始日時 | DATETIME | NOT NULL | |
| `end_at` | 終了日時 | DATETIME | NOT NULL | |
| `purpose` | 利用目的 | VARCHAR(255) | | |

### 4 主要なビジネスロジック・制約ルール
- **重複予約の禁止**:
  新規予約時および変更時、対象の `room_id` に対して、`[指定した開始日時] < end_at` かつ `[指定した終了日時] > start_at` となる既存データが `Reservations` テーブルに1件でも存在する場合は、エラーを返して処理を中断する。
- **予約時間の単位**: 
  予約は15分または30分単位でのみ受け付ける。