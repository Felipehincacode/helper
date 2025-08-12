# Instalación de Postman en Ubuntu y exportar colecciones

## Opción 1: Snap (rápido)

```bash
sudo snap install postman
```

## Opción 2: Binario .tar.gz

```bash
wget https://dl.pstmn.io/download/latest/linux64 -O postman.tar.gz
sudo tar -xzf postman.tar.gz -C /opt
sudo ln -sf /opt/Postman/Postman /usr/bin/postman
```

Opcional: crear acceso en el menú (archivo `.desktop`):

```bash
sudo tee /usr/share/applications/postman.desktop >/dev/null <<'EOF'
[Desktop Entry]
Name=Postman
Comment=API Client
Exec=/usr/bin/postman
Icon=/opt/Postman/app/resources/app/assets/icon.png
Terminal=false
Type=Application
Categories=Development;Utility;
EOF
```

## Abrir Postman

```bash
postman
```

## Exportar colecciones en Postman

1) Abre Postman y ve a "Collections".
2) En la colección, clic en `…` (tres puntos) → "Export".
3) Formato recomendado: `Collection v2.1` → "Export".
4) Guarda el `.json` generado.


