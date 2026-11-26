import {Link} from "react-router-dom";

interface props {
  id: number;
  name: string;
  building: string;
  floor: number;
  status: string;
  description: string;

fields: {
    label: string;
    value: string | number;
}[];
}

export function ItemCard({id, name, building, floor, status, description, fields}: props) {
    return (
        <div>
            <h3>{name}</h3>
         {fields.map((field) => (
            <p key={field.label}>
                <strong>{field.label}:</strong> {field.value}
            </p>
        ))}   
        </div>
    );
}

    