import { Accordion, Span } from "@chakra-ui/react";

const faqItems = [
  {
    value: "a",
    question: "What makes XYZ Company's products so unique?",
    answer:
      "At XYZ Company, we pride ourselves on innovation and cutting-edge technology. Our products are crafted with a perfect blend of creativity and functionality, setting them apart from the competition. We constantly strive to push the boundaries of what's possible to deliver a truly exceptional user experience.",
  },
  {
    value: "b",
    question:
      "How does XYZ Company contribute to sustainability and environmental conservation?",
    answer:
      "XYZ Company is committed to environmental responsibility. We implement eco-friendly practices throughout our production process, from sourcing materials to manufacturing. Our dedication to sustainability extends beyond our products, as we actively engage in initiatives to reduce our carbon footprint and promote a greener future.",
  },
  {
    value: "c",
    question:
      "What kind of support can customers expect from XYZ Company's customer service team?",
    answer:
      "At XYZ Company, customer satisfaction is our top priority. Our dedicated support team is available 24/7 to address any inquiries or concerns you may have. Whether you need assistance with product usage, troubleshooting, or general information, our knowledgeable and friendly customer service representatives are always ready to provide prompt and effective support.",
  },
  {
    value: "d",
    question: "How does XYZ Company stay ahead of industry trends?",
    answer:
      "XYZ Company stays at the forefront of industry trends through continuous research and development. We invest heavily in staying ahead of the curve, monitoring market dynamics, and actively seeking feedback from our customers. By embracing innovation and staying agile, we ensure that our products and services evolve to meet the ever-changing needs of our dynamic customer base.",
  },
  {
    value: "e",
    question:
      "Can you tell us about XYZ Company's commitment to community involvement?",
    answer:
      "XYZ Company is deeply committed to giving back to the communities we serve. We actively engage in philanthropic initiatives, supporting local charities and community projects. Additionally, we encourage our employees to participate in volunteer programs, fostering a culture of social responsibility. By being actively involved in the community, we aim to make a positive impact beyond the products and services we offer.",
  },
];

export function FAQ() {
  return (
    <section id="faq">
      <h1>FAQ (คำถามที่พบบ่อย)</h1>

      <Accordion.Root
        className="faq-accordion"
        collapsible
        defaultValue={["a"]}
      >
        {faqItems.map((item) => (
          <Accordion.Item
            key={item.value}
            value={item.value}
            className="faq-accordion-item"
          >
            <Accordion.ItemTrigger className="faq-accordion-trigger">
              <Span className="faq-accordion-question">
                <strong>Q:</strong> {item.question}
              </Span>
              <Accordion.ItemIndicator className="faq-accordion-indicator" />
            </Accordion.ItemTrigger>
            <Accordion.ItemContent className="faq-accordion-content">
              <Accordion.ItemBody className="faq-accordion-answer">
                <strong>A:</strong> {item.answer}
              </Accordion.ItemBody>
            </Accordion.ItemContent>
          </Accordion.Item>
        ))}
      </Accordion.Root>
    </section>
  );
}
