import Button from "@/components/Button";
import Field from "@/components/Field";
import TextArea from "@/components/TextArea";

type BookFormProps = {
  action: (formData: FormData) => Promise<void>;
  submitLabel: string;
  book?: { title: string; author: string; summary: string };
};

export default function BookForm(props: BookFormProps) {
  return (
    <form action={props.action} className="mt-6 flex flex-col gap-4">
      <Field
        label="Titre"
        name="title"
        required
        maxLength={255}
        defaultValue={props.book?.title}
      />
      <Field
        label="Auteur"
        name="author"
        required
        maxLength={255}
        defaultValue={props.book?.author}
      />
      <TextArea
        label="Résumé"
        name="summary"
        required
        defaultValue={props.book?.summary}
      />
      <Button type="submit" className="self-start">
        {props.submitLabel}
      </Button>
    </form>
  );
}
