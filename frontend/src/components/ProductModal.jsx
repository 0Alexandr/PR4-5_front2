import React, { useEffect, useState } from "react";

export default function ProductModal({ open, mode, initialProduct, onClose, onSubmit }) {
    const [name, setName] = useState("");
    const [category, setCategory] = useState("");
    const [desc, setDesc] = useState("");
    const [img, setImg] = useState("");
    const [price, setPrice] = useState("");
    const [stock, setStock] = useState("");
    const [rating, setRating] = useState("");

    useEffect(() => {
        if (!open) return;
        setName(initialProduct?.name ?? "");
        setCategory(initialProduct?.category ?? "");
        setDesc(initialProduct?.desc ?? "");
        setImg(initialProduct?.img ?? "");
        setPrice(initialProduct?.price != null ? String(initialProduct.price) : "");
        setStock(initialProduct?.stock != null ? String(initialProduct.stock) : "");
        setRating(initialProduct?.rating != null ? String(initialProduct.rating) : "");
    }, [open, initialProduct]);

    if (!open) return null;

    const title = mode === "edit" ? "Редактирование товара" : "Добавление товара";

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!name.trim()) return alert("Введите название");
        if (!category.trim()) return alert("Введите категорию");
        const parsedPrice = Number(price);
        if (!Number.isFinite(parsedPrice) || parsedPrice <= 0) return alert("Введите корректную цену");
        const parsedStock = Number(stock);
        if (!Number.isFinite(parsedStock) || parsedStock < 0) return alert("Введите корректное количество");
        const parsedRating = Number(rating);
        if (!Number.isFinite(parsedRating) || parsedRating < 0 || parsedRating > 5) return alert("Рейтинг от 0 до 5");

        onSubmit({
            id: initialProduct?.id,
            name: name.trim(),
            category: category.trim(),
            desc: desc.trim(),
            img: img.trim(),
            price: parsedPrice,
            stock: parsedStock,
            rating: parsedRating,
        });
    };

    return (
        <div className="backdrop" onMouseDown={onClose}>
            <div className="modal" onMouseDown={e => e.stopPropagation()} role="dialog" aria-modal="true">
                <div className="modal__header">
                    <div className="modal__title">{title}</div>
                    <button className="iconBtn" onClick={onClose}>✕</button>
                </div>
                <form className="form" onSubmit={handleSubmit}>
                    <label className="label">Название
                        <input className="input" value={name} onChange={e => setName(e.target.value)} placeholder="Например, iPhone 16" autoFocus />
                    </label>
                    <label className="label">Категория
                        <input className="input" value={category} onChange={e => setCategory(e.target.value)} placeholder="Например, Смартфоны" />
                    </label>
                    <label className="label">Описание
                        <input className="input" value={desc} onChange={e => setDesc(e.target.value)} placeholder="Краткое описание товара" />
                    </label>
                    <label className="label">Фото (путь)
                        <input className="input" value={img} onChange={e => setImg(e.target.value)} placeholder="images/iphone16pro.png" />
                    </label>
                    <label className="label">Цена (₽)
                        <input className="input" value={price} onChange={e => setPrice(e.target.value)} placeholder="Например, 88000" inputMode="numeric" />
                    </label>
                    <label className="label">Количество на складе
                        <input className="input" value={stock} onChange={e => setStock(e.target.value)} placeholder="Например, 10" inputMode="numeric" />
                    </label>
                    <label className="label">Рейтинг (0–5)
                        <input className="input" value={rating} onChange={e => setRating(e.target.value)} placeholder="Например, 4.8" inputMode="decimal" />
                    </label>
                    <div className="modal__footer">
                        <button type="button" className="btn" onClick={onClose}>Отмена</button>
                        <button type="submit" className="btn btn--primary">{mode === "edit" ? "Сохранить" : "Добавить"}</button>
                    </div>
                </form>
            </div>
        </div>
    );
}