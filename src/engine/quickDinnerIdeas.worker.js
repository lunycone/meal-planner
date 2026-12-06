import { quickDinnerIdeas } from './quickDinnerIdeas'
self.onmessage = ({ data }) => {
  try { self.postMessage({ ideas: quickDinnerIdeas(data) }) }
  catch (error) { self.postMessage({ error: String(error?.message ?? error) }) }
}
