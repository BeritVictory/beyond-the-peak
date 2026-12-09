"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Check, RotateCcw, ShieldAlert } from "lucide-react";
import { EQUIPMENT_CHECKLIST, GUIDE_TOPICS } from "@/data/guide";

const STORAGE_KEY = "btp-equipment-checklist-v1";
const EMPTY_SNAPSHOT = "[]";

function subscribeStorage(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("btp-storage-update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("btp-storage-update", callback);
  };
}

function getSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? EMPTY_SNAPSHOT;
  } catch {
    return EMPTY_SNAPSHOT;
  }
}

export function TrekkingGuideSection() {
  const raw = useSyncExternalStore(
    subscribeStorage,
    getSnapshot,
    () => EMPTY_SNAPSHOT
  );

  let checkedIds: string[] = [];
  try {
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) checkedIds = parsed;
  } catch {
    checkedIds = [];
  }

  const saveIds = useCallback((next: string[]) => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      window.dispatchEvent(new Event("btp-storage-update"));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const toggleItem = (id: string) => {
    const next = checkedIds.includes(id)
      ? checkedIds.filter((item) => item !== id)
      : [...checkedIds, id];
    saveIds(next);
  };

  const resetChecklist = () => {
    saveIds([]);
  };

  const progressPct = Math.round(
    (checkedIds.length / EQUIPMENT_CHECKLIST.length) * 100
  );

  return (
    <section
      id="guide"
      aria-labelledby="guide-heading"
      className="border-t border-mist/15 bg-snow py-24 text-midnight sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="space-y-3 lg:col-span-7">
            <p className="font-display text-xs uppercase tracking-[0.26em] text-forest/80">
              SECTION 06 · TREKKING GUIDE &amp; LEAVE NO TRACE
            </p>
            <h2
              id="guide-heading"
              className="text-3xl font-semibold tracking-tight text-midnight sm:text-5xl"
            >
              Cẩm nang chuẩn bị &amp; An toàn đường núi
            </h2>
          </div>
          <div className="lg:col-span-5 flex items-start gap-3 border-l-2 border-forest/40 pl-4 text-xs leading-relaxed text-forest/85">
            <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-forest" aria-hidden="true" />
            <p>
              Nội dung dưới đây mang tính tham khảo giáo dục phổ thông. Luôn
              kiểm tra điều kiện thực tế, khuyến cáo địa phương và đi cùng người
              dẫn đường có chuyên môn trước mỗi chuyến trekking.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* 6 Educational Modules */}
          <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-7">
            {GUIDE_TOPICS.map((topic) => (
              <article
                key={topic.id}
                className="border-t border-midnight/20 pt-5 space-y-3"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-display text-sm font-semibold text-sandstone bg-midnight px-2 py-0.5">
                    {topic.number}
                  </span>
                  <h3 className="text-lg font-semibold text-midnight">
                    {topic.title}
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-forest/85">
                  {topic.summary}
                </p>
                <ul className="space-y-1.5 text-xs leading-relaxed text-midnight/80">
                  {topic.points.map((pt, idx) => (
                    <li key={idx} className="flex gap-2">
                      <span className="text-forest font-bold">·</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          {/* Interactive Equipment Checklist with localStorage */}
          <aside
            aria-label="Danh sách kiểm tra trang bị cá nhân"
            className="lg:col-span-5 border border-midnight/15 bg-midnight p-6 text-snow sm:p-8 self-start"
          >
            <div className="flex items-start justify-between gap-4 border-b border-mist/20 pb-5">
              <div>
                <p className="font-display text-xs uppercase tracking-[0.22em] text-sandstone">
                  CHECKLIST TRANG BỊ
                </p>
                <h3 className="mt-1 text-xl font-semibold text-snow">
                  Kiểm tra trước khi khởi hành
                </h3>
                <p className="mt-1 text-xs text-mist">
                  Đã chuẩn bị {checkedIds.length}/{EQUIPMENT_CHECKLIST.length} mục (tự động lưu trên trình duyệt)
                </p>
              </div>
              <button
                type="button"
                onClick={resetChecklist}
                aria-label="Đặt lại danh sách trang bị"
                className="inline-flex items-center gap-1.5 border border-mist/30 px-2.5 py-1.5 text-[11px] uppercase tracking-[0.15em] text-mist hover:border-sandstone hover:text-sandstone"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Đặt lại
              </button>
            </div>

            <div className="my-4 h-1.5 w-full bg-forest">
              <div
                className="h-full bg-sandstone transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            <ul className="divide-y divide-mist/15">
              {EQUIPMENT_CHECKLIST.map((item) => {
                const isChecked = checkedIds.includes(item.id);
                return (
                  <li key={item.id} className="py-3">
                    <label className="flex cursor-pointer items-start gap-3">
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleItem(item.id)}
                        className="sr-only"
                      />
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                          isChecked
                            ? "border-sandstone bg-sandstone text-midnight"
                            : "border-mist/50 bg-transparent"
                        }`}
                      >
                        {isChecked && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                      </span>
                      <span className="space-y-0.5">
                        <span
                          className={`block text-sm font-medium transition-colors ${
                            isChecked ? "text-mist line-through" : "text-snow"
                          }`}
                        >
                          {item.label}
                        </span>
                        <span className="block text-xs text-mist">
                          {item.category} · {item.note}
                        </span>
                      </span>
                    </label>
                  </li>
                );
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  );
}
