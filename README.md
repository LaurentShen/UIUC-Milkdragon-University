# 伊利诺伊大学奶龙香槟分校

**University of Illinois Milkdragon–Champaign** — a fan-made campus parody, in orange and blue.

一个静态趣味主页。点击按钮可前往 [UIUC 官网](https://illinois.edu/)，页面不会自动跳转。

- 横版校名字标，提供透明底与深蓝底配色。
- 站立、大笑两种奶龙表情。
- 英文、简体中文、繁体中文；首次根据浏览器语言选择，之后记住手动选择。
- 浅色、深色及跟随系统主题；偏好仅保存在当前浏览器。
- 适配手机、平板和桌面，尊重系统减少动态效果的设置。

## 本地查看

页面由 HTML、CSS 和 JavaScript 构成，没有构建步骤，也不需要安装 Node.js 依赖。

在仓库目录运行：

```sh
python3 -m http.server 8080 --directory public --bind 0.0.0.0
```

然后打开 `http://localhost:8080/`。局域网其他设备可通过运行机器的 IP 和该端口访问。

## Docker 部署

安装 Docker 和 Compose 插件后，在仓库目录运行：

```sh
docker compose up -d
```

默认监听 `0.0.0.0:8080`。若该端口已被其他服务使用，可指定另一个端口：

```sh
SITE_PORT=8090 docker compose up -d
```

更新网页后重新拉取代码即可；`public/` 以只读方式挂载，通常无需重建镜像。

```sh
git pull --ff-only
```

如修改了 Nginx 配置，再运行 `docker compose restart web`。HTML、CSS 和 JavaScript 会要求浏览器重新验证缓存；图片、SVG 和字体的缓存时长为一小时。

## 域名与 HTTPS

可使用中文域名及其对应的 Punycode 写法：

```text
伊利诺伊大学奶龙香槟分校.com
xn--qoqa60u7dx68atna45i848awpdp46ibl5avbp.com
```

将 `@` 和需要使用的 `www` 记录指向服务器公网地址，再在现有反向代理中添加站点。域名解析和网页部署是两个独立步骤。

例如，使用服务器上的 Caddy，将下列站点块加入现有配置。示例假设页面运行在同一机器的 `8080` 端口；请按实际情况调整，不要覆盖其他站点。

```caddyfile
xn--qoqa60u7dx68atna45i848awpdp46ibl5avbp.com, www.xn--qoqa60u7dx68atna45i848awpdp46ibl5avbp.com {
    reverse_proxy 127.0.0.1:8080
}
```

公开访问 HTTPS 还需要正确的域名解析、证书及对应的网络入口配置。本仓库不会自动修改 DNS 或启用 GitHub Pages。

## 修改内容

```text
public/
  index.html       页面结构
  styles.css       布局、配色和动画
  app.js           语言、主题和表情交互
  assets/          横版字标和奶龙图片
deploy/
  nginx.conf       容器内静态站点配置
compose.yaml      Docker Compose 配置
```

## 来源与许可

这是非官方爱好者作品，与伊利诺伊大学、UIUC 或奶龙权利人无隶属或合作关系。真实学校信息以 [illinois.edu](https://illinois.edu/) 为准。

源代码采用 [MIT License](LICENSE)。角色、大学标识、字标等第三方素材不在代码许可范围内；素材说明见 [CREDITS.md](CREDITS.md)。
