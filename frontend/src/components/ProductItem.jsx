import React from "react";

export default function ProductItem({ product, onEdit, onDelete }) {
    const stars = "★".repeat(Math.round(product.rating)) + "☆".repeat(5 - Math.round(product.rating));

    return (
        <div className="productCard">
            <div className="productCard__image">
                <img src={product.img} alt={product.name} />
            </div>
            <div className="productCard__body">
                <span className="productCategory">{product.category}</span>
                <div className="productName">{product.name}</div>
                <div className="productDesc">{product.desc}</div>
                <div className="productRating">{stars} {product.rating}</div>
                <div className="productCard__footer">
                    <div>
                        <div className="productPrice">{product.price.toLocaleString('ru-RU')} ₽</div>
                        <div className="productStock">На складе: {product.stock} шт.</div>
                        <div className="productStock" style={{ opacity: 0.4, fontSize: '10px', marginTop: '2px' }}>ID: {product.id}</div>
                    </div>
                    <div className="productActions">
                        <button className="btn" onClick={() => onEdit(product)}>✏️</button>
                        <button className="btn btn--danger" onClick={() => onDelete(product.id)}>🗑️</button>
                    </div>
                </div>
            </div>
        </div>
    );
}