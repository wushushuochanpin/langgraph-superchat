#!/usr/bin/env python3.11
import sys
import pathlib
import os

# 添加当前目录到路径
cwd = pathlib.Path(__file__).parent
sys.path.insert(0, str(cwd))

# 导入配置
from langgraph_cli import config
from langgraph_api.cli import run_server

# 加载配置
config_path = cwd / "langgraph.json"
config_json = config.validate_config_file(config_path)

# 设置依赖路径
dependencies = config_json.get("dependencies", [])
for dep in dependencies:
    dep_path = cwd / dep
    if dep_path.is_dir() and dep_path.exists():
        sys.path.insert(0, str(dep_path))

graphs = config_json.get("graphs", {})

print(f"启动LangGraph服务器...")
print(f"主机: 0.0.0.0")
print(f"端口: 2024")
print(f"Graphs: {list(graphs.keys())}")

# 启动服务器
run_server(
    "0.0.0.0",
    2024,
    False,  # no reload
    graphs,
    open_browser=False,
    env=config_json.get("env"),
    store=config_json.get("store"),
)
