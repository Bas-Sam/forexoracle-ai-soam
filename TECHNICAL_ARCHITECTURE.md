# Technical Architecture: ForexOracle AI

## System Stack
*   **Frontend**: React (v19) with TypeScript.
*   **Styling**: Tailwind CSS for a modern, high-contrast "fintech" aesthetic.
*   **AI Engine**: Google Gemini API (`@google/genai`).
*   **Visualizations**: Recharts for confidence gauging and custom CSS for "Thinking" states.
*   **Icons**: Lucide-React for semantic UI cues.

## LLM Configuration
The application uses the **Gemini 3 Pro Preview** model (`gemini-3-pro-preview`) due to its advanced reasoning capabilities and support for complex tool-use.

### Grounding Tool: Google Search
The core technical advantage of this app is the integration of the `googleSearch` tool. This allows the model to:
1.  Bypass its training data cutoff.
2.  Access live economic calendars (e.g., Bloomberg, Reuters, ForexFactory).
3.  Verify current exchange rates and immediate breaking news.

## The System Prompt
The model is governed by a structured prompt that enforces professional financial analysis. The core logic is as follows:

```text
Analyze the future performance of the currency pair {targetCurrency}/{baseCurrency}.

Predict the movement of {targetCurrency} RELATIVE to {baseCurrency}. 
- If {targetCurrency} will strengthen against {baseCurrency}, the prediction is RISE.
- If {targetCurrency} will weaken against {baseCurrency}, the prediction is FALL.

Perform a deep sentiment analysis based on:
1. Recent economic news (inflation, interest rates, GDP) for both currency regions.
2. Geopolitical stability and its impact on this specific pair.
3. Central bank policies (e.g., Fed vs ECB, or SNB vs BoJ).

You MUST use the Google Search tool to find the absolute latest data from today or this week.
```

## Data Structuring (JSON Schema)
To ensure the UI remains type-safe and consistent, we utilize `responseSchema` to force the LLM to return valid JSON.

| Property | Type | Description |
| :--- | :--- | :--- |
| `prediction` | Enum | `RISE`, `FALL`, or `NEUTRAL`. |
| `confidenceScore` | Integer | Percentage (0-100) based on signal strength. |
| `reasoning` | String | A high-level executive summary. |
| `detailedThinking` | String | A step-by-step breakdown of the analysis process. |
| `keyFactors` | Array | Objects containing `title`, `impact`, `sentiment`, and `url`. |

## Sequence of Operations
1.  **Client Input**: User selects a currency pair (e.g., EUR/USD).
2.  **API Call**: The `geminiService` initializes the `GoogleGenAI` client.
3.  **Tool Execution**: Gemini identifies that it needs current news and triggers the `googleSearch` tool.
4.  **Information Retrieval**: Search results are fed back into the model's context.
5.  **Reasoning**: The model synthesizes the search data against its internal knowledge of economic theory.
6.  **Structured Output**: The model generates a JSON object following the defined schema.
7.  **Grounding Enrichment**: The frontend extracts `groundingMetadata` to provide direct source links for the identified news factors.
8.  **UI Rendering**: The state updates, triggering animations and rendering the Gauge chart.

## Security & Performance
*   **Environment Variables**: The API key is managed via `process.env.API_KEY`, ensuring it is never hardcoded.
*   **Error Handling**: Robust try-catch blocks handle API rate limits (429s) or search failures gracefully.
*   **Memoization**: Use of `useCallback` and `useMemo` in the React layer prevents unnecessary re-renders during high-data throughput.
