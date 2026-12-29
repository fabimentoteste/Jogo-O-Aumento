declare namespace Cloudflare {
  interface Env {
    DB?: D1Database;
    PAINEL_ADMIN?: string;
    BUCKET?: R2Bucket;
  }
}
