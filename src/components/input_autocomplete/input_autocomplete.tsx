import {useState} from "react";
import {Combobox} from "@headlessui/react";
import {Option} from "@/models/common_model";

type Props<T> = {
  options: Option<T>[]
  onSelect: (value?: T) => void
}

export default function InputAutoComplete<T>(props: Props<T>) {
  const [selected, setSelected] = useState(undefined as Option<T> | undefined);
  const [query, setQuery] = useState("");

  const filtered =
    query === "" ?
      props.options :
      props.options.filter(function(value) {
        return (value
          .title
          .toLowerCase()
          .replace(/\s+/g, "")
          .includes(query.toLowerCase().replace(/\s+/g, "")));
      });

  return (
    <Combobox<Option<T>> value={selected} onChange={function(option) {
      setSelected(option);
      props.onSelect(option.value);
    }}>
      <div className="relative w-full">
        <Combobox.Input
          className="input-form"
          autoComplete="off"
          displayValue={function(opt: Option<string>) {
            return opt.title;
          }}
          onChange={function(event) {
            return setQuery(event.target.value);
          }}
        />
        <Combobox.Options className="absolute mt-1 max-h-48 w-full overflow-auto rounded-md bg-white py-1 text-base shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none">
          {filtered.length === 0 && query !== "" ? (
            <div className="relative cursor-default select-none py-2 px-4 text-gray-700">
              Nothing found.
            </div>
          ) : (
            filtered.map(function(opt2, ind) {
              return ((
                <Combobox.Option
                  key={ind}
                  className={function({active}) {
                    return (`relative cursor-default select-none py-2 px-4 ${active ? "bg-teal-600 text-white" : "text-gray-900"
                    } rounded-md mx-2`);
                  }
                  }
                  value={opt2}
                >
                  {function({selected}) {
                    return ((
                      <>
                        <span
                          className={`block truncate ${selected ? "font-medium" : "font-normal"
                          }`}
                        >
                          {opt2.title}
                        </span>
                      </>
                    ));
                  }}
                </Combobox.Option>
              ));
            })
          )}
        </Combobox.Options>
      </div>
    </Combobox>
  );
}
