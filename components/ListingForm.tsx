// Jayden Park
// Collects listing details and previews as seller types

"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { CardBody, ImageFrame, MissingImage } from "@/components/ListingCard.styles";
import { Fields, Preview, PreviewCard, SellLayout } from "@/components/ListingForm.styles";

const categories = ["Textbooks", "Cap & Gown", "Dorm", "Electronics", "Other"];
const conditions = ["New", "Like New", "Good", "Fair"];

export default function ListingForm() {
    const router = useRouter();

    // Store inputs for live preview
    const [title, setTitle] = useState("");
    const [price, setPrice] = useState("");
    const [description, setDescription] = useState("");
    const [category, setCategory] = useState("");
    const [condition, setCondition] = useState("");
    const [imageUrl, setImageUrl] = useState("");
    const [imageFailed, setImageFailed] = useState(false);
    const [message, setMessage] = useState("");
    const [saving, setSaving] = useState(false);

    // Convert price to number
    const amount = Number(price);
    let previewPrice = "$--";

    if (price !== "" && Number.isFinite(amount) && amount >= 0) {
        previewPrice = amount === 0 ? "Free" : `$${amount.toFixed(2)}`;
    }

    // Preview https or http links only
    let previewImage = "";

    try {
        const url = new URL(imageUrl.trim());
        if (url.protocol === "http:" || url.protocol === "https:") {
            previewImage = url.href;
        }
    } catch {}

    // save listing to API
    async function saveListing() {
        if (saving) return;

        if (!title.trim()) {
            setMessage("Enter a title for your listing.");
            return;
        }

        if (imageUrl.trim() && !previewImage) {
            setMessage("Use an image URL that starts with http:// or https://.");
            return;
        }

        setMessage("");
        setSaving(true);

        try {
            const response = await fetch("/api/listings", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    title: title.trim(),
                    price: amount,
                    description: description.trim(),
                    category,
                    condition,
                    imageUrl: previewImage,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setMessage(data.message || "Could not post your listing.");
                return;
            }

            // Open listing after it saves
            router.push(`/listings/${data.id}`);
        } catch {
            setMessage("Something went wrong while posting your listing.");
        } finally {
            setSaving(false);
        }
    }

    return (
        <SellLayout>
            <Fields
                onChange={() => setMessage("")}
                onSubmit={(event) => {
                    event.preventDefault();
                    saveListing();
                }}
            >
                <label htmlFor="listing-title">Title</label>
                <input
                    id="listing-title"
                    required
                    maxLength={80}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                />

                <label htmlFor="listing-price">Price ($)</label>
                <input
                    id="listing-price"
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                />

                <label htmlFor="listing-description">Description (optional)</label>
                <textarea
                    id="listing-description"
                    rows={3}
                    maxLength={1000}
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                />

                <label htmlFor="listing-category">Category</label>
                <select
                    id="listing-category"
                    required
                    value={category}
                    onChange={(event) => setCategory(event.target.value)}
                >
                    <option value="">Choose a category</option>
                    {categories.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>

                <label htmlFor="listing-condition">Condition</label>
                <select
                    id="listing-condition"
                    required
                    value={condition}
                    onChange={(event) => setCondition(event.target.value)}
                >
                    <option value="">Choose a condition</option>
                    {conditions.map((option) => (
                        <option key={option} value={option}>{option}</option>
                    ))}
                </select>

                <label htmlFor="listing-image">Image URL (optional)</label>
                <input
                    id="listing-image"
                    type="url"
                    value={imageUrl}
                    onChange={(event) => {
                        setImageUrl(event.target.value);
                        setImageFailed(false);
                    }}
                />

                <button type="submit" disabled={saving}>
                    {saving ? "Posting..." : "Post Listing"}
                </button>
                <p role="status">{message}</p>
            </Fields>

            <Preview>
                <h2>Live preview</h2>
                <PreviewCard>
                    <ImageFrame>
                        {previewImage && !imageFailed ? (
                            <Image
                                src={previewImage}
                                alt={title.trim() || "Listing photo"}
                                fill
                                sizes="(max-width: 700px) 100vw, 420px"
                                unoptimized
                                onError={() => setImageFailed(true)}
                            />
                        ) : (
                            <MissingImage>
                                <span>BU</span>
                                <span>{imageFailed ? "Photo unavailable" : "Add a photo URL"}</span>
                            </MissingImage>
                        )}
                    </ImageFrame>

                    <CardBody>
                        {category && <p className="category">{category}</p>}
                        <h3>{title.trim() || "Your title goes here"}</h3>
                        <p className="price">{previewPrice}</p>
                        {condition && <p className="condition">{condition}</p>}
                        {description.trim() && <p>{description}</p>}
                    </CardBody>
                </PreviewCard>
            </Preview>
        </SellLayout>
    );
}