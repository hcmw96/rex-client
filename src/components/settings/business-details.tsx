"use client";

import { useState } from "react";
import { Input } from "@/components/ui/Input";
import { Button } from "@/components/ui/Button";
import { useToast } from "@/lib/use-toast";

export interface BusinessDetailsData {
  business_name: string;
  business_url: string;
  address: string;
  phone: string;
  gbp_url: string;
  area_served: string;
}

interface BusinessDetailsProps {
  initial: BusinessDetailsData;
}

export function BusinessDetails({ initial }: BusinessDetailsProps) {
  const { toast } = useToast();
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [form, setForm] = useState(initial);

  const handleSave = async () => {
    setSaving(true);
    try {
      const res = await fetch("/api/settings/business", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error || "Failed to save");
      }
      toast("Business details updated", "success");
      setEditing(false);
    } catch (e) {
      toast(
        e instanceof Error ? e.message : "Something went wrong",
        "error"
      );
    } finally {
      setSaving(false);
    }
  };

  const fields: { key: keyof BusinessDetailsData; label: string }[] = [
    { key: "business_name", label: "Business name" },
    { key: "business_url", label: "Website" },
    { key: "address", label: "Address" },
    { key: "phone", label: "Phone" },
    { key: "gbp_url", label: "Google Business Profile URL" },
    { key: "area_served", label: "Area served" },
  ];

  return (
    <section className="rounded-xl border border-border bg-surface p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-primary">Business details</h2>
        {!editing ? (
          <button
            type="button"
            onClick={() => setEditing(true)}
            className="text-sm text-secondary hover:text-primary cursor-pointer transition-colors duration-150"
          >
            Edit
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => {
                setForm(initial);
                setEditing(false);
              }}
              className="text-sm text-secondary hover:text-primary cursor-pointer"
            >
              Cancel
            </button>
            <Button
              type="button"
              onClick={handleSave}
              isLoading={saving}
              className="!px-4 !py-2 !text-sm"
            >
              Save
            </Button>
          </div>
        )}
      </div>

      {editing ? (
        <div className="space-y-4 max-w-lg">
          {fields.map(({ key, label }) => (
            <Input
              key={key}
              label={label}
              value={form[key]}
              onChange={(e) =>
                setForm((f) => ({ ...f, [key]: e.target.value }))
              }
            />
          ))}
        </div>
      ) : (
        <dl className="space-y-4">
          {fields.map(({ key, label }) => (
            <div key={key}>
              <dt className="text-xs text-muted uppercase tracking-widest mb-1">
                {label}
              </dt>
              <dd className="text-sm text-primary">
                {form[key] || "—"}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
}
