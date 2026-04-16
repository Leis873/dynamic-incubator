# README - Agent Doesn't Need to READ this

Hi there for this agentConfig I would recommend these commands in order:
```
1. /speckit.specify & optional - /speckit.clarify (same chat)
2. /speckit.plan
3. /speckit.tasks
4./speckit.implement (same as tasks)

If something is wrong in the spec, plan, tasks. Just ask the agent to fix it then run the steps below that. 
```

The way to use this agent config for your project is to run /speckit.specify, then run the /speckit.clarify to complete the back-and-forth brainstorming. Then in a brand new agent window, run /speckit.plan, let it read the newly saved spec.md off your hard drive, generate the plan.md, and close the window. Again open a brand new agent window and run /speckit.tasks and /speckit.implement, allowing the agent a perfectly clean context window with maximum brainpower dedicated solely to writing the actual code. If changes need to be made then go to speckit.tasks again with the new changes. 

## Typical Workflow

1. Have a feature idea or GitHub issue
2. Run `/speckit.specify feat #12 Add login page` — creates spec
3. (Optional) Run `/speckit.clarify` — refine underspecified areas
4. Run `/speckit.plan` — generates plan + research + data model
5. Run `/speckit.tasks` — generates implementation task list
6. Run `/speckit.implement` — executes the tasks
7. Review, test, and merge the PR

## Each Command Definition

### 1. specify
Allows you to specify the feature you want to work on with the feature description (and the GitHub issue number and branch type).

example usage:
```
/speckit.specify feat #12 Add a login page with email input and guest access
```
or 
```
/speckit.specify  Add a login page with email input and guest access
```

It can create the github issue for you (I think it uses gh but MCP might work as well (less secure)). Then it writes the spec template and creates a pr. 

### 2. clarify
Basically for you to make more changes and define the feature well. 
example:
```
/speckit.clarify
```
It will read the spec and github issues if updated and then ask clarification questions to update the spec. 

### 3. plan

Then we create the plan for the spec. Additionally you can speficy if you want different phases to implement or if you are using a team of agents then ask that as well.  
```
/speckit.plan only work on getting the UX working spec 5-example-ux
```
This will runs `setup-plan.sh` to copy the plan template and then read the spec and constitution to get the techical plan like with the language, deps, storage, testing then create `research.md`, `data-model.md`, `contracts/`, and `quickstart.md`. It requires that the `spec.md` exists in the feature you are working on.

### 4. tasks

Generates the task list.

example: 
```
/speckit.tasks spec 5-example-ux
```

### 5. implement 

Executes the tasks. (optional) specific tasks or phases to focus on.

example: 
```
/speckit.implement focus on phase one which is the UX task phase. 
```
This basically executes the tasks and then reports the progress. 

## Branch Naming

Feature branches must follow the pattern: `<type>/<issue#>-<short-name>`

Examples: `feat/12-login-page`, `fix/45-auth-redirect`, `docs/8-readme-update`

The scripts use the branch name to find the matching `specs/` directory by numeric prefix.

## File Structure

```
.agent/
├── workflows/
│   ├── speckit.specify.md           # Workflow for /speckit.specify
│   ├── speckit.plan.md              # Workflow for /speckit.plan
│   ├── speckit.tasks.md             # Workflow for /speckit.tasks
│   ├── speckit.implement.md         # Workflow for /speckit.implement
│   ├── speckit.clarify.md           # Workflow for /speckit.clarify
│   ├── speckit.checklist.md         # Workflow for /speckit.checklist
│   ├── speckit.analyze.md           # Workflow for /speckit.analyze
│   ├── speckit.constitution.md      # Workflow for /speckit.constitution
│   ├── speckit.taskstoissues.md     # Workflow for /speckit.
├── templates/
│   ├── spec-template.md         # Template for specs
│   ├── plan-template.md         # Template for implementation plans
│   ├── tasks-template.md        # Template for task lists
│   ├── checklist-template.md    # Template for checklists
│   └── constitution-template.md # Template for constitution
└── scripts/bash/
    ├── common.sh                # Shared functions (branch detection, paths)
    ├── create-new-feature.sh    # Creates branch + spec directory
    ├── setup-plan.sh            # Copies plan template to feature dir
    ├── check-prerequisites.sh   # Validates required docs exist
    └── update-agent-context.sh  # Updates agent context filestaskstoissues

.project/
├── constitution.md  # Basically constitution for the project. 
└── rules.md  # Basically the rules for the project. 

specs/
└── <number>-<feature-name>/
    ├── spec.md                  # Feature specification
    ├── plan.md                  # Implementation plan
    ├── tasks.md                 # Task breakdown
    ├── research.md              # Research decisions
    ├── data-model.md            # Entity definitions
    ├── quickstart.md            # Dev setup / test scenarios
    ├── contracts/               # Interface contracts
    └── checklists/              # Quality checklists
```