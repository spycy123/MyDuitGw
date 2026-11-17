# CI / CD Pipeline Documentation: MyDuitGw

Dokumentasi otomatisasi integrasi dan pengiriman berkesinambungan (*Continuous Integration & Continuous Delivery*) untuk **MyDuitGw**.

## Arsitektur Pipeline
Pipeline otomatis berjalan menggunakan **GitHub Actions** yang terdefinisi pada `.github/workflows/ci.yml`.

### Tahapan Otomatisasi (Workflow Jobs):
1. **Lint Check**: Memvalidasi standar penulisan kode JavaScript/TypeScript menggunakan ESLint.
2. **Type Checking**: Memvalidasi kepatuhan tipe TypeScript (`tsc -b`).
3. **Production Build**: Menguji kompilasi aset frontend via Vite (`vite build`) untuk memastikan tidak ada import rusak atau bundling error.

```mermaid
flowchart LR
    Push([Push / PR ke main]) --> Checkout[Checkout Code]
    Checkout --> SetupNode[Setup Node.js 20]
    SetupNode --> Install[npm ci]
    Install --> Lint[ESLint Check]
    Lint --> Build[TypeScript & Vite Build]
    Build --> Status{Status?}
    Status -- Sukses --> GreenPass[All Checks Passed]
    Status -- Gagal --> Alert[Kirim Notifikasi Gagal]
```
