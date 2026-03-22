import OpenAI from "openai";
import { NextRequest, NextResponse } from "next/server";

const client = new OpenAI({
  baseURL: "https://api.deepseek.com/v1",
  apiKey: process.env.DEEPSEEK_API_KEY || "",
});

export async function POST(req: NextRequest) {
  try {
    const { productName, currentQuarter, plannedFeatures, strategicThemes, customerRequests, techConstraints } = await req.json();
    if (!productName?.trim()) {
      return NextResponse.json({ error: "Product name is required." }, { status: 400 });
    }

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content: `You are an expert product manager and presentation designer. Generate professional quarterly product roadmap presentations with clear timeline visualizations and stakeholder talking points.`,
        },
        {
          role: "user",
          content: `Generate a quarterly product roadmap presentation:

**Product Name:** ${productName}
**Current Quarter:** ${currentQuarter || "Q1 2025"}
**Planned Features by Quarter:** ${plannedFeatures || "Not specified"}
**Strategic Themes:** ${strategicThemes || "Not specified"}
**Top Customer Requests:** ${customerRequests || "Not specified"}
**Technical Constraints:** ${techConstraints || "None specified"}

Generate a complete roadmap presentation including:

## Slide 1: Executive Summary
- Product vision overview
- Key themes for the year
- Big bets and strategic priorities

## Slide 2: Roadmap Timeline (Q1-Q4)
- Quarterly swimlanes with feature names
- Theme groupings per quarter
- Dependencies and milestones

## Slide 3-6: Quarterly Deep-Dives (one per quarter)
For each quarter:
- **Theme:** [Quarter name]
- **Features:** [Feature list with descriptions]
- **Business Rationale:** [Why these features matter]
- **Success Metrics:** [How to measure impact]
- **Risk Flags:** [What could go wrong]

## Slide 7: Customer Requests Mapping
- Top 10 customer requests
- Which quarter addresses which request
- Prioritization rationale

## Slide 8: Stakeholder Talking Points
- Executive summary talking points
- Common questions and answers
- Risk acknowledgment language

Format as markdown slides with clear ### headers for each slide section.`,
        },
      ],
      max_tokens: 1600,
      temperature: 0.8,
    });

    const result = completion.choices[0]?.message?.content || "";
    return NextResponse.json({ result });
  } catch (err) {
    console.error(err);
    return NextResponse.json({ error: "Generation failed." }, { status: 500 });
  }
}
