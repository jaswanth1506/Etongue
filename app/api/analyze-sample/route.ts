import { generateObject } from "ai"
import { z } from "zod"

export const maxDuration = 60

const herbAnalysisSchema = z.object({
  herbIdentified: z.string().describe("The identified herb species"),
  purityPercentage: z.number().min(0).max(100).describe("Purity percentage of the sample"),
  adulterationFlag: z.boolean().describe("Whether adulteration is detected"),
  confidenceScore: z.number().min(0).max(100).describe("AI model confidence in identification"),
  authenticityScore: z.number().min(0).max(100).describe("Overall authenticity score"),
  topPredictions: z
    .array(
      z.object({
        herb: z.string(),
        confidence: z.number().min(0).max(100),
        probability: z.number().min(0).max(1),
      }),
    )
    .describe("Top 3 herb predictions with confidence scores"),
  detectedIssues: z
    .array(
      z.object({
        type: z.enum(["contamination", "adulteration", "quality", "purity"]),
        severity: z.enum(["low", "medium", "high", "critical"]),
        description: z.string(),
        confidence: z.number().min(0).max(100),
      }),
    )
    .describe("Any quality or authenticity issues detected"),
  sensorAnalysis: z
    .object({
      rfSignal: z.object({
        strength: z.number().min(0).max(100),
        frequency: z.number(),
        anomalies: z.array(z.string()),
      }),
      nirSpectrum: z.object({
        peaks: z.array(z.number()),
        baseline: z.number(),
        quality: z.enum(["excellent", "good", "fair", "poor"]),
      }),
      voltammogram: z.object({
        currentPeak: z.number(),
        potential: z.number(),
        stability: z.number().min(0).max(100),
      }),
    })
    .describe("Detailed sensor analysis results"),
  ayurvedicProperties: z
    .object({
      rasa: z.array(z.string()).describe("Ayurvedic taste properties"),
      virya: z.string().describe("Potency (hot/cold)"),
      vipaka: z.string().describe("Post-digestive effect"),
      prabhava: z.string().describe("Special therapeutic effect"),
    })
    .describe("Traditional Ayurvedic properties of the identified herb"),
  recommendations: z.array(z.string()).describe("Quality recommendations and usage guidelines"),
  processingTime: z.number().describe("Analysis processing time in seconds"),
})

export async function POST(req: Request) {
  try {
    const { fileData, metadata, sampleInfo } = await req.json()

    if (!fileData || !metadata) {
      return Response.json({ error: "Missing file data or metadata" }, { status: 400 })
    }

    const startTime = Date.now()

    const { object: analysisResult } = await generateObject({
      model: "openai/gpt-5",
      schema: herbAnalysisSchema,
      messages: [
        {
          role: "system",
          content: `You are an expert AI system for herbal authenticity testing using electronic tongue (e-tongue) technology. 
          You analyze sensor data from RF signals, NIR spectroscopy, and voltammetry to determine herb authenticity, purity, and quality.
          
          Your analysis should be thorough and scientifically accurate, considering:
          - Spectral fingerprints unique to each herb species
          - Chemical composition markers
          - Adulteration patterns and common contaminants
          - Quality indicators from sensor responses
          - Traditional Ayurvedic properties of identified herbs
          
          Provide detailed, actionable insights for pharmaceutical and research applications.`,
        },
        {
          role: "user",
          content: `Analyze this herbal sample data:
          
          File: ${metadata.name} (${metadata.size} bytes)
          Sample Type: ${sampleInfo?.herbType || "Unknown"}
          Batch ID: ${sampleInfo?.batchId || "N/A"}
          Supplier: ${sampleInfo?.supplier || "Unknown"}
          
          Sensor Data Summary:
          - Rows: ${metadata.rowCount || "N/A"}
          - Columns: ${metadata.columnCount || "N/A"}
          - File Type: ${metadata.type}
          
          Please provide a comprehensive authenticity analysis including identification, purity assessment, quality evaluation, and any detected issues or adulterations.`,
        },
      ],
      maxOutputTokens: 3000,
      temperature: 0.3, // Lower temperature for more consistent scientific analysis
    })

    const processingTime = (Date.now() - startTime) / 1000

    const finalResult = {
      ...analysisResult,
      processingTime: Math.round(processingTime * 10) / 10,
      ritualHash: `0x${Math.random().toString(16).substring(2, 66)}`, // Mock blockchain hash
    }

    return Response.json({
      success: true,
      analysis: finalResult,
      metadata: {
        modelUsed: "openai/gpt-5",
        processingTime,
        timestamp: new Date().toISOString(),
      },
    })
  } catch (error) {
    console.error("Analysis error:", error)
    return Response.json(
      {
        error: "Analysis failed",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    )
  }
}
