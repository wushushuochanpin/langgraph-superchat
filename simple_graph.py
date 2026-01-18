from typing import Annotated, TypedDict
from langchain_core.messages import BaseMessage
from langgraph.graph import StateGraph, add_messages

class State(TypedDict):
    messages: Annotated[list[BaseMessage], add_messages]

def echo_node(state: State) -> State:
    """简单的回显节点"""
    return {"messages": state["messages"]}

# 创建图
graph = StateGraph(State)
graph.add_node("echo", echo_node)
graph.set_entry_point("echo")
graph.set_finish_point("echo")

app = graph.compile()
