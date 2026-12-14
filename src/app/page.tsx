import { EditorLayout } from "@/components/editor/EditorLayout";
import { ThemeEditorProvider } from "@/context/ThemeEditorContext";

export default function Home() {
  return <ThemeEditorProvider><EditorLayout /></ThemeEditorProvider>;
}
