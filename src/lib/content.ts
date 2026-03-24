import fs from "fs";
import path from "path";
import matter from "gray-matter";
import { EventItem } from "./types";

const eventsDir = path.join(process.cwd(), "content", "events");

export function getAllEvents(): EventItem[] {
  if (!fs.existsSync(eventsDir)) return [];

  const files = fs.readdirSync(eventsDir);

  const events = files
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const fullPath = path.join(eventsDir, file);
      const raw = fs.readFileSync(fullPath, "utf-8");
      const { data, content } = matter(raw);

      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title ?? "Untitled Event",
        date: data.date ?? "",
        location: data.location ?? "",
        summary: data.summary ?? "",
        body: content.trim(),
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));

  return events;
}