import re
from typing import Annotated, Literal

from pydantic import BaseModel, Field, TypeAdapter

_STORY_DONE = "story-done"
# the user typing the command: "/story-done <name>", with or without the name
_TYPED_STORY_DONE = re.compile(r"\s*/story-done(?:\s+(.*))?", re.DOTALL)


class _SkillInput(BaseModel):
    skill: str
    args: str = ""


class SkillCall(BaseModel):
    """claude invoking a skill or command itself (PreToolUse on the Skill tool)."""

    hook_event_name: Literal["PreToolUse"]
    tool_name: Literal["Skill"]
    tool_input: _SkillInput


class PromptSubmit(BaseModel):
    """shalev typing a prompt, slash commands included (UserPromptSubmit)."""

    hook_event_name: Literal["UserPromptSubmit"]
    prompt: str


HookEvent = Annotated[SkillCall | PromptSubmit, Field(discriminator="hook_event_name")]

_hook_event_adapter = TypeAdapter(HookEvent)


def parse_hook_event(raw_input: str) -> SkillCall | PromptSubmit:
    return _hook_event_adapter.validate_json(raw_input)


def story_done_args(event: SkillCall | PromptSubmit) -> str | None:
    """the arguments of a /story-done call, or None when the event is anything else."""
    match event:
        case SkillCall(tool_input=tool_input):
            return tool_input.args if tool_input.skill == _STORY_DONE else None
        case PromptSubmit(prompt=prompt):
            typed = _TYPED_STORY_DONE.fullmatch(prompt)
            return None if typed is None else typed.group(1) or ""
