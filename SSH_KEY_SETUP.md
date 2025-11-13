# SSH Key Setup for GitHub

## ✅ SSH Key Oluşturuldu ve GitHub'a Eklendi!

### 📋 Public Key (GitHub'a eklendi):

```
ssh-ed25519 AAAAC3NzaC1lZDI1NTE5AAAAIO3aPZgo5SzDxBZUoDfE+0jNe7vKqR9WCDvZz8jN5H3E cosotech@github
```

**Not**: Key ayrıca `github_ssh_key.txt` dosyasında da mevcut.

---

## 🔗 GitHub Repository:

**Repository URL**: https://github.com/haliskoc/cosotech.git

---

## 🧪 Test Etme:

SSH key'in çalıştığını test et:

```bash
ssh -T git@github.com
```

Başarılı olursa şunu göreceksin:
```
Hi haliskoc! You've successfully authenticated, but GitHub does not provide shell access.
```

---

## 📦 Git Yapılandırması:

```bash
# Git kullanıcı bilgilerini ayarla
git config --global user.name "Halis Koç"
git config --global user.email "contact@cosotech.team"

# SSH kullanmak için remote URL'i güncelle
git remote set-url origin git@github.com:haliskoc/cosotech.git
```

---

## 🚀 Kod Gönderme:

```bash
# Değişiklikleri stage'e al
git add .

# Commit yap
git commit -m "feat: add security improvements and Vercel config"

# GitHub'a push et
git push origin main
```

---

## 🔐 Güvenlik Notları:

- ✅ Private key: `~/.ssh/cosotech_github` (GİZLİ - asla paylaşma!)
- ✅ Public key: `~/.ssh/cosotech_github.pub` (GitHub'a eklenecek)
- ✅ SSH agent'a eklendi
- ✅ Ed25519 algoritması kullanıldı (modern ve güvenli)

---

## 📝 Sorun Giderme:

Eğer "Permission denied" hatası alırsan:

```bash
# SSH config dosyası oluştur
cat > ~/.ssh/config << 'EOF'
Host github.com
  HostName github.com
  User git
  IdentityFile ~/.ssh/cosotech_github
  IdentitiesOnly yes
EOF

# İzinleri düzelt
chmod 600 ~/.ssh/config
chmod 600 ~/.ssh/cosotech_github
chmod 644 ~/.ssh/cosotech_github.pub
```

