
Step 1 — The Audit (NO code allowed)

Use this before every implementation, so Cursor cannot jump ahead.

    Prompt:
    "Analyze the design at @https://www.figma.com/design/7GNaXRpctTdQy4BbJiFBum/Leupold-UX-Design-System?node-id=1-11766&m=dev
    STRICTLY follow my .cursorrules — especially the verification_rules, branding_consistency, and figma_mcp_workflow sections.

    Do NOT write any implementation code yet.

    Perform the audit:

        List every UI pattern/section visible (Header, Footer, Nav, Rating, Icons, etc.).
        Search my src/components folder and tell me which existing components match these patterns.
        Identify all brand assets used (logos, icons, images) and confirm their color consistency.
        Identify any missing components and tell me which npx untitledui@latest add [component] commands are required.

    Wait for my confirmation before writing any code."


Step 2 — The Implementation (Corrected)

    Prompt:
    "Now implement the page using the components identified in the audit.

    STRICTLY follow my .cursorrules — especially:

        verification_rules (STOP before writing raw JSX)
        branding_consistency (use primary brand assets, not mismatched Figma exports)
        figma_mcp_workflow (literal Figma implementation)
        tailwind rules (use CSS variables and tokens)

    Requirements:

        Use ONLY existing components from src/components unless explicitly instructed otherwise.
        If ANY component is needed but missing, STOP and tell me to run npx untitledui@latest add [component-name] with the specific component name.
        Implement spacing, typography, and layout literally from Figma.

    Do not introduce custom SVGs, custom HTML, or creative redesigns."