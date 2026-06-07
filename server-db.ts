import fs from "fs";
import path from "path";
import crypto from "crypto";
import { Product, ContactSubmission } from "./src/types";
import { DEFAULT_PRODUCTS } from "./src/data/defaultProducts";

const DB_FILE = path.join(process.cwd(), "database.json");

interface DatabaseSchema {
  users: { [username: string]: string }; // username -> sha256_hash
  phones: Product[];
  contacts: ContactSubmission[];
}

function hashPassword(password: string): string {
  return crypto.createHash("sha256").update(password).digest("hex");
}

export class Database {
  private static load(): DatabaseSchema {
    if (!fs.existsSync(DB_FILE)) {
      const defaultDb: DatabaseSchema = {
        users: {
          admin: hashPassword("admin123")
        },
        phones: DEFAULT_PRODUCTS,
        contacts: []
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2));
      return defaultDb;
    }
    try {
      const raw = fs.readFileSync(DB_FILE, "utf-8");
      return JSON.parse(raw);
    } catch (e) {
      console.error("Failed to parse database, resetting to default...", e);
      const defaultDb: DatabaseSchema = {
        users: {
          admin: hashPassword("admin123")
        },
        phones: DEFAULT_PRODUCTS,
        contacts: []
      };
      fs.writeFileSync(DB_FILE, JSON.stringify(defaultDb, null, 2));
      return defaultDb;
    }
  }

  private static save(db: DatabaseSchema) {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2));
  }

  static getPhones(): Product[] {
    const db = this.load();
    return db.phones;
  }

  static getPhoneById(id: string): Product | undefined {
    const db = this.load();
    return db.phones.find(p => p.id === id);
  }

  static addPhone(phone: Omit<Product, "id">): Product {
    const db = this.load();
    const id = phone.name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
    
    // Check if duplicate ID exists, append unique suffix if so
    let uniqueId = id;
    let counter = 1;
    while (db.phones.some(p => p.id === uniqueId)) {
      uniqueId = `${id}-${counter}`;
      counter++;
    }

    const newProduct: Product = { ...phone, id: uniqueId };
    db.phones.push(newProduct);
    this.save(db);
    return newProduct;
  }

  static updatePhone(id: string, phoneData: Partial<Product>): Product | undefined {
    const db = this.load();
    const index = db.phones.findIndex(p => p.id === id);
    if (index === -1) return undefined;

    const updatedProduct = { ...db.phones[index], ...phoneData, id }; // lock ID
    db.phones[index] = updatedProduct;
    this.save(db);
    return updatedProduct;
  }

  static deletePhone(id: string): boolean {
    const db = this.load();
    const initialLength = db.phones.length;
    db.phones = db.phones.filter(p => p.id !== id);
    if (db.phones.length === initialLength) return false;
    this.save(db);
    return true;
  }

  static authenticate(password: string): boolean {
    const db = this.load();
    const hashed = hashPassword(password);
    return db.users["admin"] === hashed;
  }

  static addContact(submission: Omit<ContactSubmission, "id" | "createdAt">): ContactSubmission {
    const db = this.load();
    const newSubmission: ContactSubmission = {
      ...submission,
      id: "contact-" + Date.now() + "-" + Math.floor(Math.random() * 1000),
      createdAt: new Date().toISOString()
    };
    db.contacts.push(newSubmission);
    this.save(db);
    return newSubmission;
  }

  static getContacts(): ContactSubmission[] {
    const db = this.load();
    return db.contacts;
  }
}
