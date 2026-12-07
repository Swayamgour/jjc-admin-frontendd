import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";
import { Btn, Field, Input, Textarea } from "../../ui/UI";

const modules = {
  toolbar: [
    [{ header: [1, 2, 3, false] }],
    ["bold", "italic", "underline", "strike"],
    [{ list: "ordered" }, { list: "bullet" }],
    ["blockquote", "code-block"],
    ["link", "image"],
    [{ align: [] }],
    [{ color: [] }, { background: [] }],
    ["clean"],
  ],
};

const formats = [
  "header",
  "bold",
  "italic",
  "underline",
  "strike",
  "list",
  "bullet",
  "blockquote",
  "code-block",
  "link",
  "image",
  "align",
  "color",
  "background",
];

export default function BlogContentStep({ form, setForm }) {
  const faqs = Array.isArray(form.faqs) ? form.faqs : [];

  const addFaq = () => {
    setForm({ ...form, faqs: [...faqs, { question: "", answer: "" }] });
  };

  const updateFaq = (index, key, value) => {
    const next = [...faqs];
    next[index] = { ...next[index], [key]: value };
    setForm({ ...form, faqs: next });
  };

  const removeFaq = (index) => {
    setForm({ ...form, faqs: faqs.filter((_, i) => i !== index) });
  };

  return (
    <div className="step-content">
      <Field
        label="Content"
        hint="Write your blog content. Headings, paragraphs and lists will automatically be saved as HTML."
      >
        <ReactQuill
          theme="snow"
          value={form.content || ""}
          onChange={(value) =>
            setForm({
              ...form,
              content: value,
            })
          }
          modules={modules}
          formats={formats}
          style={{ minHeight: "450px" }}
        />
      </Field>

      <div className="dynamic-header" style={{ marginTop: 32 }}>
        <h3>Article FAQs (for FAQPage Schema &amp; Accordion)</h3>
        <Btn type="button" onClick={addFaq}>
          Add FAQ
        </Btn>
      </div>

      <div className="dynamic-cards">
        {faqs.length === 0 ? (
          <div className="dynamic-empty">
            <p>No FAQs added yet.</p>
          </div>
        ) : (
          faqs.map((faq, idx) => (
            <div key={idx} className="dynamic-card">
              <Field label={`Question #${idx + 1}`}>
                <Input
                  value={faq.question || ""}
                  onChange={(e) => updateFaq(idx, "question", e.target.value)}
                  placeholder="Enter FAQ question"
                />
              </Field>
              <Field label="Answer">
                <Textarea
                  rows={3}
                  value={faq.answer || ""}
                  onChange={(e) => updateFaq(idx, "answer", e.target.value)}
                  placeholder="Enter concise FAQ answer"
                />
              </Field>
              <Btn variant="danger" type="button" onClick={() => removeFaq(idx)}>
                Remove
              </Btn>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
