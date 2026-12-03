from typing import Annotated, Literal

from pydantic import BaseModel, Field, TypeAdapter


class _FileInput(BaseModel):
    file_path: str


class _NotebookInput(BaseModel):
    notebook_path: str


class FileEditCall(BaseModel):
    tool_name: Literal["Edit", "Write", "MultiEdit"]
    tool_input: _FileInput


class NotebookEditCall(BaseModel):
    tool_name: Literal["NotebookEdit"]
    tool_input: _NotebookInput


ToolCall = Annotated[FileEditCall | NotebookEditCall, Field(discriminator="tool_name")]

_tool_call_adapter = TypeAdapter(ToolCall)


def parse_tool_call(raw_input: str) -> FileEditCall | NotebookEditCall:
    """the PreToolUse payload claude code sends on stdin. any other tool, or a missing path, fails validation."""
    return _tool_call_adapter.validate_json(raw_input)


def changed_path(call: FileEditCall | NotebookEditCall) -> str:
    match call:
        case FileEditCall():
            return call.tool_input.file_path
        case NotebookEditCall():
            return call.tool_input.notebook_path
