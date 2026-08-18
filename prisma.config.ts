import { defineConfig, env } from "prisma/config";

// Prisma ORM v7 يفصل إعداد الاتصال عن schema.prisma نفسه
// راجع: https://www.prisma.io/docs/orm/reference/prisma-config-reference
export default defineConfig({
  schema: "prisma/schema.prisma",
  datasource: {
    url: env("DATABASE_URL"),
  },
});
