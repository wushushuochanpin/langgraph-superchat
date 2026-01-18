# LangGraph 可视化编排工作室（示例）

本目录提供一个前后端分离的演示页面：
- **backend/** 提供配置 schema 的 API (`/api/schema`)。
- **frontend/** 通过 fetch 读取 schema 并渲染 UI。

## 目录结构

```
examples/graph-studio/
  backend/
    app.py
    data/schema.json
  frontend/
    index.html
    styles.css
    app.js
```

## 运行方式

### 1) 启动后端 API

```bash
python examples/graph-studio/backend/app.py
```

### 2) 启动前端静态服务

```bash
cd examples/graph-studio/frontend
python -m http.server 5173
```

浏览器访问：`http://localhost:5173`

> 前端默认调用 `http://localhost:8000/api/schema`，后端已开启 CORS。可按需调整。
