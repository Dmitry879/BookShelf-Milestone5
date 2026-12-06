import { useState } from "react";
 function MultiSelectInput({
  label,
  options,
  selected,
  onChange,
  listId
 }) {
  const [input, setInput] = useState('');

  function addItem() {
    const name = input.trim();

    if (!name) {
      return;
    }

    const exists = selected.some(
      item => item.name.toLowerCase() === name.toLowerCase()
    );

    if (!exists) {
      onChange([...selected, {name: name}]);
    }

    setInput('');
  }

  function removeItem(index) {
    onChange(selected.filter((item, i) => i !== index));
  }

  return (
    <div className="mb-3">

      <label className="form-label" htmlFor={`${listId}-input`}>
        {label}
      </label>

      <div className="d-flex flex-wrap gap-2 mb-2">

        {selected.map((item, index) => (
          <div
            key={item.name}
            className="badge bg-secondary d-flex align-items-center gap-2 p-2"
          >
            {item.name}

            <button
              type="button"
              className="btn-close btn-close-white"
              aria-label={`Remove ${item.name}`}
              onClick={() => removeItem(index)}
            />
          </div>
        ))}

      </div>

      <div className="input-group">

        <input
          id={`${listId}-input`}
          type="text"
          className="form-control"
          list={listId}
          value={input}
          onChange={event => setInput(event.target.value)}
        />

        <datalist id={listId}>
          {options.map(option => (
            <option
              key={option.id}
              value={option.name}
            />
          ))}
        </datalist>

        <button
          type="button"
          className="btn btn-dark"
          onClick={addItem}
        >
          Add
        </button>

      </div>

    </div>
  )
 }

 export default MultiSelectInput