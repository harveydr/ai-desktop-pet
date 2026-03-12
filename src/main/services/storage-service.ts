import Store from 'electron-store';
import Database from 'better-sqlite3';
import path from 'path';
import { app } from 'electron';
import type { Message, Config, Reminder } from '../../shared/types';
import { DEFAULT_CONFIG } from '../../shared/constants';

export class StorageService {
  private db: Database.Database;
  private store: Store;

  constructor() {
    const dbPath = path.join(app.getPath('userData'), 'app.db');
    this.db = new Database(dbPath);
    this.store = new Store();

    this.initTables();
  }

  private initTables() {
    this.db.exec(`
      CREATE TABLE IF NOT EXISTS chat_history (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        role TEXT NOT NULL,
        content TEXT NOT NULL,
        timestamp INTEGER NOT NULL
      );
      
      CREATE TABLE IF NOT EXISTS reminders (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        description TEXT,
        remind_time INTEGER NOT NULL,
        is_completed INTEGER DEFAULT 0,
        created_at INTEGER NOT NULL
      );
    `);
  }

  saveConfig(config: Config) {
    this.store.set('config', config);
  }

  loadConfig(): Config {
    return this.store.get('config', DEFAULT_CONFIG) as Config;
  }

  saveChatHistory(messages: Message[]) {
    const deleteStmt = this.db.prepare('DELETE FROM chat_history');
    deleteStmt.run();

    const insertStmt = this.db.prepare(`
      INSERT INTO chat_history (role, content, timestamp)
      VALUES (?, ?, ?)
    `);

    for (const msg of messages) {
      insertStmt.run(msg.role, msg.content, msg.timestamp);
    }
  }

  loadChatHistory(): Message[] {
    const stmt = this.db.prepare('SELECT * FROM chat_history ORDER BY id ASC');
    return stmt.all() as Message[];
  }

  saveReminder(reminder: Omit<Reminder, 'id'>) {
    const stmt = this.db.prepare(`
      INSERT INTO reminders (title, description, remind_time, is_completed, created_at)
      VALUES (?, ?, ?, ?, ?)
    `);
    const result = stmt.run(
      reminder.title,
      reminder.description || null,
      reminder.remindTime,
      reminder.isCompleted ? 1 : 0,
      reminder.createdAt
    );
    return result.lastInsertRowid as number;
  }

  getReminders(): Reminder[] {
    const stmt = this.db.prepare('SELECT * FROM reminders ORDER BY remind_time ASC');
    return stmt.all().map((row: any) => ({
      ...row,
      remindTime: row.remind_time,
      isCompleted: row.is_completed === 1,
      createdAt: row.created_at,
    })) as Reminder[];
  }

  updateReminder(id: number, updates: Partial<Reminder>) {
    const setClauses: string[] = [];
    const values: any[] = [];

    if (updates.title !== undefined) {
      setClauses.push('title = ?');
      values.push(updates.title);
    }
    if (updates.description !== undefined) {
      setClauses.push('description = ?');
      values.push(updates.description);
    }
    if (updates.remindTime !== undefined) {
      setClauses.push('remind_time = ?');
      values.push(updates.remindTime);
    }
    if (updates.isCompleted !== undefined) {
      setClauses.push('is_completed = ?');
      values.push(updates.isCompleted ? 1 : 0);
    }

    if (setClauses.length === 0) return;

    values.push(id);
    const stmt = this.db.prepare(`
      UPDATE reminders SET ${setClauses.join(', ')} WHERE id = ?
    `);
    stmt.run(...values);
  }

  deleteReminder(id: number) {
    const stmt = this.db.prepare('DELETE FROM reminders WHERE id = ?');
    stmt.run(id);
  }
}
