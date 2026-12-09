"use client";

import { useCallback, useSyncExternalStore } from "react";
import { Check, Compass, RotateCcw } from "lucide-react";

const CHALLENGE_GOALS = [
  {
    id: "first-trail",
    title: "Chuyến trekking đầu tiên an toàn",
    subtitle: "Làm quen với đi bộ đường dài cự ly ngắn và vừa sức.",
  },
  {
    id: "endurance",
    title: "Rèn luyện sức bền 4 tuần",
    subtitle: "Xây dựng thói quen đi bộ, leo cầu thang và phục hồi đều đặn.",
  },
  {
    id: "leave-no-trace",
    title: "Thực hành 100% Leave No Trace",
    subtitle: "Mang toàn bộ rác thải cá nhân ra khỏi rừng và bảo vệ nguồn nước.",
  },
];

const PREP_STEPS = [
  {
    id: "prep-1",
    text: "Kiểm tra sức khỏe tổng quát và bắt đầu vận động vừa sức ít nhất 2–4 tuần trước chuyến đi.",
  },
  {
    id: "prep-2",
    text: "Tìm hiểu kỹ địa hình, dự báo thời tiết và đi cùng người dẫn đường uy tín.",
  },
  {
    id: "prep-3",
    text: "Thử giày, ba lô và trang phục giữ ấm trước ngày khởi hành thực tế.",
  },
  {
    id: "prep-4",
    text: "Chuẩn bị túi rác cá nhân và cam kết không xả thải, không bẻ cây hay đốt lửa trái phép.",
  },
];

const STORAGE_KEY = "btp-personal-challenge-v1";
const DEFAULT_SNAPSHOT = JSON.stringify({
  selectedGoal: "first-trail",
  completedSteps: [] as string[],
});

function subscribeChallenge(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener("btp-challenge-update", callback);
  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener("btp-challenge-update", callback);
  };
}

function getChallengeSnapshot(): string {
  try {
    return localStorage.getItem(STORAGE_KEY) ?? DEFAULT_SNAPSHOT;
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

export function PersonalChallengeSection() {
  const raw = useSyncExternalStore(
    subscribeChallenge,
    getChallengeSnapshot,
    () => DEFAULT_SNAPSHOT
  );

  let selectedGoal = "first-trail";
  let completedSteps: string[] = [];
  try {
    const parsed = JSON.parse(raw);
    if (typeof parsed?.selectedGoal === "string") {
      selectedGoal = parsed.selectedGoal;
    }
    if (Array.isArray(parsed?.completedSteps)) {
      completedSteps = parsed.completedSteps;
    }
  } catch {
    selectedGoal = "first-trail";
    completedSteps = [];
  }

  const saveChallenge = useCallback(
    (goal: string, steps: string[]) => {
      try {
        localStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({ selectedGoal: goal, completedSteps: steps })
        );
        window.dispatchEvent(new Event("btp-challenge-update"));
      } catch {
        // Ignore storage errors
      }
    },
    []
  );

  const setSelectedGoal = (goal: string) => {
    saveChallenge(goal, completedSteps);
  };

  const toggleStep = (id: string) => {
    const next = completedSteps.includes(id)
      ? completedSteps.filter((item) => item !== id)
      : [...completedSteps, id];
    saveChallenge(selectedGoal, next);
  };

  const resetChallenge = () => {
    saveChallenge("first-trail", []);
  };

  const progress = Math.round(
    (completedSteps.length / PREP_STEPS.length) * 100
  );

  return (
    <section
      id="challenge"
      aria-labelledby="challenge-heading"
      className="border-t border-mist/15 bg-midnight py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1440px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <p className="font-display text-xs uppercase tracking-[0.26em] text-sandstone">
              SECTION 09 · PERSONAL CHALLENGE
            </p>
            <h2
              id="challenge-heading"
              className="text-3xl font-semibold tracking-tight text-snow sm:text-5xl"
            >
              Thiết lập mục tiêu của riêng bạn
            </h2>
            <p className="text-sm leading-relaxed text-mist sm:text-base">
              Giới hạn đáng chinh phục nhất là sự chuẩn bị nghiêm túc và nhịp
              bước bền vững của chính bạn. Chọn một mục tiêu phù hợp với thể
              trạng hiện tại và theo dõi quá trình chuẩn bị an toàn.
            </p>

            <div className="space-y-3 pt-2">
              {CHALLENGE_GOALS.map((goal) => {
                const active = selectedGoal === goal.id;
                return (
                  <button
                    key={goal.id}
                    type="button"
                    onClick={() => setSelectedGoal(goal.id)}
                    aria-pressed={active}
                    className={`w-full border p-4 text-left transition-colors ${
                      active
                        ? "border-sandstone bg-forest text-snow"
                        : "border-mist/25 bg-transparent text-snow/80 hover:border-sandstone/60"
                    }`}
                  >
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-sm font-semibold">{goal.title}</span>
                      <Compass
                        className={`h-4 w-4 ${
                          active ? "text-sandstone" : "text-mist"
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <p className="mt-1 text-xs text-mist">{goal.subtitle}</p>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="lg:col-span-7 border border-mist/20 bg-forest/55 p-6 sm:p-10 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between gap-4 border-b border-mist/20 pb-5">
                <div>
                  <span className="font-display text-xs uppercase tracking-[0.2em] text-sandstone">
                    TIẾN ĐỘ CHUẨN BỊ
                  </span>
                  <p className="mt-1 text-2xl font-semibold text-snow">
                    {progress}% sẵn sàng
                  </p>
                </div>
                <button
                  type="button"
                  onClick={resetChallenge}
                  className="inline-flex items-center gap-1.5 border border-mist/30 px-3 py-1.5 text-xs uppercase tracking-[0.16em] text-mist hover:border-sandstone hover:text-sandstone"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  Đặt lại
                </button>
              </div>

              <div className="my-5 h-2 w-full bg-midnight">
                <div
                  className="h-full bg-sandstone transition-all duration-300"
                  style={{ width: `${progress}%` }}
                />
              </div>

              <ul className="space-y-4">
                {PREP_STEPS.map((step) => {
                  const done = completedSteps.includes(step.id);
                  return (
                    <li key={step.id}>
                      <label className="flex cursor-pointer items-start gap-3.5 border border-mist/15 bg-midnight/45 p-4 transition-colors hover:border-sandstone/40">
                        <input
                          type="checkbox"
                          checked={done}
                          onChange={() => toggleStep(step.id)}
                          className="sr-only"
                        />
                        <span
                          aria-hidden="true"
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                            done
                              ? "border-sandstone bg-sandstone text-midnight"
                              : "border-mist/50"
                          }`}
                        >
                          {done && <Check className="h-3.5 w-3.5 stroke-[2.5]" />}
                        </span>
                        <span
                          className={`text-sm leading-relaxed ${
                            done ? "text-mist line-through" : "text-snow/90"
                          }`}
                        >
                          {step.text}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            </div>

            <p className="mt-6 border-t border-mist/20 pt-4 text-xs leading-relaxed text-mist">
              Lưu ý an toàn: Không cố gắng vượt quá sức chịu đựng của cơ thể hay
              mạo hiểm trong thời tiết xấu. Mọi chuyến đi đều cần ưu tiên an
              toàn và sự tôn trọng thiên nhiên lên hàng đầu.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
