import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Loader2 } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { formatReference } from "@/lib/bible";
import { saveNote, type StudyNote, type VerseTarget } from "@/lib/study.functions";

interface NoteEditorProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  note: StudyNote | null;
  verse: VerseTarget | null;
}

export function NoteEditor({ open, onOpenChange, note, verse }: NoteEditorProps) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const queryClient = useQueryClient();
  const save = useServerFn(saveNote);
  const mutation = useMutation({
    mutationFn: save,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ["study"] });
      toast.success(note ? "Anotação atualizada" : "Anotação salva");
      onOpenChange(false);
    },
  });
  const linkedVerse = verse ?? note?.verse ?? null;
  const resetMutation = mutation.reset;

  useEffect(() => {
    if (open) {
      setTitle(note?.title ?? "");
      setContent(note?.content ?? "");
      resetMutation();
    }
  }, [open, note, resetMutation]);

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!content.trim()) return;
    mutation.mutate({
      data: {
        title,
        content,
        ...(note ? { id: note.id } : {}),
        ...(verse ? { verseId: verse.id } : {}),
      },
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="rounded-2xl sm:max-w-xl">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl">
            {note ? "Editar anotação" : "Nova anotação"}
          </DialogTitle>
          <DialogDescription>
            Registre uma percepção, uma pergunta ou algo que quer revisitar.
          </DialogDescription>
        </DialogHeader>
        {linkedVerse && (
          <div className="rounded-xl border-l-2 border-gold bg-accent/55 px-4 py-3">
            <p className="text-xs font-semibold text-primary">
              {formatReference(linkedVerse.book, linkedVerse.chapter, linkedVerse.verse)}
            </p>
            <p className="mt-1 line-clamp-3 font-serif text-sm leading-relaxed text-muted-foreground">
              “{linkedVerse.text}”
            </p>
          </div>
        )}
        <form onSubmit={submit} className="space-y-4">
          <label className="block text-sm font-medium">
            Título <span className="font-normal text-muted-foreground">(opcional)</span>
            <input
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              maxLength={160}
              placeholder="Ex.: Graça e vida nova"
              className="mt-2 h-11 w-full rounded-xl border border-input bg-background px-3 text-sm font-normal"
            />
          </label>
          <label className="block text-sm font-medium">
            Sua anotação
            <textarea
              value={content}
              onChange={(event) => setContent(event.target.value)}
              required
              rows={7}
              maxLength={20000}
              placeholder="Escreva com suas palavras…"
              className="mt-2 w-full resize-y rounded-xl border border-input bg-background p-3 text-sm font-normal leading-relaxed"
            />
          </label>
          {mutation.isError && (
            <p role="alert" className="text-sm text-destructive">
              {mutation.error instanceof Error
                ? mutation.error.message
                : "Não foi possível salvar."}
            </p>
          )}
          <DialogFooter>
            <button
              type="button"
              onClick={() => onOpenChange(false)}
              className="h-10 cursor-pointer rounded-xl border border-border px-4 text-sm font-medium"
            >
              Cancelar
            </button>
            <button
              type="submit"
              disabled={mutation.isPending || !content.trim()}
              className="inline-flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-5 text-sm font-semibold text-primary-foreground disabled:opacity-50"
            >
              {mutation.isPending && <Loader2 className="size-4 animate-spin" />} Salvar anotação
            </button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
