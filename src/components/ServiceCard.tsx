import { CircleCheck } from "lucide-react";
import { motion } from "motion/react";
import type { JSX } from "react";

export type Service = {
  title: string;
  description: string;
  img: JSX.Element;
  items: string[];
};

type ServiceCardProps = {
  service: Service;
};

const ServiceCard = ({ service }: ServiceCardProps) => {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: -20 },
        visible: { opacity: 1, y: 0 },
      }}
      className="py-6 px-4 bg-(--primary-color) text-(--bg-color) text-center rounded-xl shadow-2xl border-2 border-(--primary-color) hover:bg-(--bg-color) hover:text-(--primary-color)"
    >
      {service.img}
      <h2 className="text-2xl font-bold my-2">{service.title}</h2>
      <p className="mb-3">{service.description}</p>
      <ul className="text-start space-y-2">
        {service.items.map((item, i) => (
          <li key={`service-item-${i}`}>
            <CircleCheck className="inline w-5 h-5 text-(--text-color) mr-2" />
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

export default ServiceCard;
