// An example: what a made-up booking app runs on, drawn from docker-compose.yml beside this file.
// Facts, with their lines in that file:
//   proxy    nginx:1.27, the only service with a port (443:443), so the only way in                      3-6
//   web      "the pages visitors see"; calls the api (API_URL)                                           7-9
//   api      "bookings, classes, members"; 3 replicas; uses db, queue and the bucket fernway-photos      10-16
//   worker   "sends reminders one hour before a class"; uses queue, db, SendGrid                         17-23
//   db       postgres:17        24-26     queue    redis:8       27-28
//   backup   "03:00 every night, keeps 14 copies"; writes to s3://fernway-backups                        29-32
// Not written there, only likely: the proxy passes visitors on to web and api (it waits for both); backup reads db.
// A solid arrow goes from the one that calls to the one that is called. The dashed ones follow the nightly copy.
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { figure, logo, name, pill, row, slab, TONE, wire } from "../../kit/iso/iso.mjs";
import { gateBack, gateFront, SHAPES } from "../../kit/iso/parts.mjs";
import { save } from "../../kit/iso/page.mjs";

const f = figure({
  width: 1240, height: 760, title: "WHAT FERNWAY RUNS ON", source: "MADE-UP EXAMPLE",
  legend: [["dot", "VISITOR"], ["line", "TALKS TO"], ["dashed", "NIGHTLY COPY, 03:00"]],
  caption: "Visitors come in through one door, and bookings live in one database, copied every night.",
});

const { you } = row(f, [138, 318], "", [{ key: "you", name: "VISITORS", note: "in a browser", icon: "user" }], { tone: TONE.grey, s: 42 });
const { web, api, worker } = row(f, [650, 172], "THE APP", [
  { key: "web", name: "WEB", note: "the pages", shape: SHAPES.window },
  { key: "api", name: "API", note: "bookings, 3 copies", shape: SHAPES.servers, n: 3, icon: "calendar-check" },
  { key: "worker", name: "WORKER", note: "sends reminders", shape: SHAPES.bell },
]);
const { queue, db, backup } = row(f, [396, 476], "DATA", [
  { key: "queue", name: "QUEUE", note: "redis 8", shape: SHAPES.queue, logo: "redis" },
  { key: "db", name: "DB", note: "postgres 17", shape: SHAPES.database, logo: "postgresql" },
  { key: "backup", name: "BACKUP", note: "keeps 14 copies", icon: "history" },
], { tone: TONE.green });
const { backups, mail, photos } = row(f, [966, 476], "OUTSIDE", [
  { key: "backups", name: "BACKUPS", note: "S3 bucket", shape: SHAPES.bucket, logo: "amazons3" },
  { key: "mail", name: "SENDGRID", note: "email service", logo: "sendgrid" },
  { key: "photos", name: "PHOTOS", note: "S3 bucket", shape: SHAPES.bucket, logo: "amazons3" },
], { tone: TONE.grey });

// The gate stands by itself, with the brand on its beam. Its wire passes between its two halves.
const GATE = [406, 252];
f.plate(slab(GATE, 74, 96, { front: 46, thick: 5 }) + gateBack(GATE, "blue"));
f.solid(GATE, 37, 83, gateFront(GATE, "blue", `<rect x="1" y="-2.6" width="30" height="28" rx="3" fill="#fff"/><g transform="translate(5,.4)">${logo("nginx", 22)}</g>`), "PROXY");
f.label(name(GATE, -4, 118, "PROXY", "one way in"));

const door = GATE[1] - 4, high = 84, turn = 524;
f.under(wire([you.tip, [you.tip[0], door], [turn, door], [turn, high], [web.tip[0], high], web.tip], { start: "dot", dots: 2, seconds: 7 }));
f.wire(wire([[web.tip[0], high], [api.tip[0], high], api.tip]) + wire([web.right, [api.tip[0], web.right[1]]], { arrow: false }));
// One line for the two that use the data; the nightly copy has its own height, so the lines never touch.
const bus = 408, night = bus + 17, side = backup.right[0] + 106;
f.wire(wire([api.out, [api.out[0], bus], [queue.tip[0], bus], queue.tip]) + wire([[db.tip[0], bus], db.tip]) + wire([worker.out, [worker.out[0], bus], [api.out[0], bus]], { arrow: false }));
f.wire(wire([api.right, [photos.tip[0], api.right[1]], photos.tip]) + wire([worker.right, [mail.tip[0], worker.right[1]], mail.tip]));
f.wire(wire([db.right, [backup.tip[0], db.right[1]], backup.tip], { dashed: true }) + wire([backup.right, [side, backup.right[1]], [side, night], [backups.tip[0], night], backups.tip], { dashed: true }));
f.over(pill(256, door, "PORT 443"));

save(dirname(fileURLToPath(import.meta.url)), f.svg(), { title: "What Fernway runs on" });
