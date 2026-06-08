import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowRight,
  Check,
  ChevronDown,
  FileText,
  Lock,
  Sparkles,
  WandSparkles
} from "lucide-react";
import "./styles.css";

const signals = [
  "同样的问题不断重复",
  "明知道不该这样却停不下来",
  "容易把结果归因成我不够好"
];

const guides = [
  "为什么你总是在重复同一种人生模式",
  "你最容易掉进哪一种旧循环",
  "你最常掉进哪几种旧模式",
  "你最深的旧伤根藏在哪里",
  "你现在最主要卡在哪一层"
];

const clarity = [
  "完成旧模式解码",
  "看见情绪能量耗散点",
  "理解深层信念来源",
  "升华自身能量场"
];

const dialogueTemplates = [
  "拒绝别人不内疚",
  "表达需求不解释过度",
  "关系误会澄清",
  "停止情绪自责",
  "设立边界不撕裂",
  "被冷淡时不追问",
  "工作沟通不内耗"
];

const insightTags = [
  "模式解码",
  "信念溯源",
  "情绪调频",
  "边界校准",
  "关系投射",
  "责任错位",
  "能量耗散",
  "内在整合"
];

const faq = [
  {
    q: "这是不是心理学课程？",
    a: "不是。它是一份结构地图，帮助你识别旧模式，不做诊断，也不承诺快速疗愈。"
  },
  {
    q: "我学过很多成长内容还适合吗？",
    a: "适合。它不是再给你更多道理，而是帮你把已有认知放回自己的真实循环里。"
  },
  {
    q: "买完能获得什么？",
    a: "你会更清楚自己为什么重复、最常进入哪种循环，以及下一步该从哪里开始。"
  }
];

function PrimaryButton({ children }) {
  return (
    <a
      href="#pay"
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-ink px-7 py-3 text-sm font-medium text-paper shadow-soft transition hover:-translate-y-0.5 hover:bg-[#242520] focus:outline-none focus:ring-4 focus:ring-clay/20 sm:w-auto"
    >
      {children}
      <ArrowRight size={17} strokeWidth={1.8} />
    </a>
  );
}

function MapVisual() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  function handleMove(event) {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width - 0.5) * 16;
    const y = ((event.clientY - rect.top) / rect.height - 0.5) * -16;
    setTilt({ x, y });
  }

  return (
    <div
      className="map-visual"
      aria-hidden="true"
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      style={{ "--tilt-x": `${tilt.x}deg`, "--tilt-y": `${tilt.y}deg` }}
    >
      <div className="energy-orbit energy-orbit-one" />
      <div className="energy-orbit energy-orbit-two" />
      <div className="map-panel map-panel-one">
        <span>触发</span>
        <strong>关系 / 评价 / 压力</strong>
      </div>
      <div className="map-line" />
      <div className="map-panel map-panel-two">
        <span>自动反应</span>
        <strong>承担 / 复盘 / 自责</strong>
      </div>
      <div className="map-line map-line-soft" />
      <div className="map-panel map-panel-three">
        <span>旧模式</span>
        <strong>我是不是不够好</strong>
      </div>
      <div className="scan-light" />
    </div>
  );
}

function App() {
  const [bumpSelected, setBumpSelected] = useState(true);

  return (
    <main className="relative min-h-screen overflow-hidden bg-paper text-ink">
      <div className="nature-backdrop" aria-hidden="true">
        <div className="sun-haze" />
        <div className="mountain mountain-back" />
        <div className="mountain mountain-front" />
        <div className="mist-band" />
      </div>

      <section className="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl gap-8 px-5 py-8 sm:px-8 lg:grid-cols-[1fr_420px] lg:px-10">
        <div className="flex flex-col justify-center">
          <p className="mb-5 inline-flex w-fit items-center gap-2 rounded-full border border-linen bg-[#FCFAF6]/80 px-4 py-2 text-xs font-medium text-muted">
            <Sparkles size={14} className="text-clay" />
            数字 PDF 指南
          </p>
          <h1 className="max-w-3xl text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
            为什么你总是在相似的地方重复？
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
            也许真正困住你的，不是性格、能力或情绪，而是一套已经运行太久的旧模式。先完成模式解码，才能重新校准自己的能量场。
          </p>

          <div className="mt-8 grid max-w-3xl gap-3 sm:grid-cols-3">
            {signals.map((item) => (
              <div key={item} className="rounded-2xl border border-linen bg-[#FCFAF6]/85 p-4 text-sm leading-6 text-muted">
                {item}
              </div>
            ))}
          </div>

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <MapVisual />
            <div>
              <p className="text-sm font-medium text-clay">你将获得的不是鸡汤，而是清晰感。</p>
              <div className="mt-5 grid gap-3">
                {clarity.map((item) => (
                  <p key={item} className="flex items-center gap-3 text-sm text-muted">
                    <Check size={17} className="text-sage" />
                    {item}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        <aside id="pay" className="flex items-center lg:sticky lg:top-6 lg:h-[calc(100vh-3rem)]">
          <div className="w-full rounded-[2rem] border border-white/80 bg-[#FCFAF6]/90 p-6 shadow-soft backdrop-blur">
            <div className="flex items-start justify-between gap-6">
              <div>
                <p className="text-sm text-muted">立即获取</p>
                <h2 className="mt-2 text-2xl font-semibold leading-8">《旧模式识别地图》</h2>
              </div>
              <FileText className="shrink-0 text-clay" size={32} strokeWidth={1.45} />
            </div>

            <div className="mt-6 space-y-3">
              {guides.map((guide, index) => (
                <p key={guide} className="flex gap-3 text-sm leading-6 text-muted">
                  <span className="font-medium text-clay">{String(index + 1).padStart(2, "0")}</span>
                  {guide}
                </p>
              ))}
            </div>

            <label className={`mt-7 flex cursor-pointer gap-4 rounded-2xl border p-4 transition ${bumpSelected ? "border-clay/35 bg-paper/80 shadow-[0_18px_45px_rgba(181,142,126,0.12)]" : "border-linen bg-paper/55"}`}>
              <input
                type="checkbox"
                checked={bumpSelected}
                onChange={(event) => setBumpSelected(event.target.checked)}
                className="mt-1 h-5 w-5 accent-[#7B6D58]"
              />
              <span>
                <span className="mb-1 flex items-center gap-2 text-sm font-semibold">
                  <WandSparkles size={16} className="text-clay" />
                  加购：高敏女性常见对话模板
                </span>
                <span className="block text-sm leading-6 text-muted">
                  直接复制可用的表达句式，帮你在关系、边界和工作沟通里少内耗。
                </span>
                <span className="mt-3 grid gap-2">
                  {dialogueTemplates.slice(0, 3).map((template) => (
                    <span key={template} className="block rounded-xl bg-[#FCFAF6] px-3 py-2 text-xs text-muted">
                      {template}
                    </span>
                  ))}
                </span>
              </span>
            </label>

            <div className="mt-7 border-t border-linen pt-5">
              <div className="flex items-center justify-between text-sm text-muted">
                <span>数字产品</span>
                <span>PDF 指南</span>
              </div>
              <div className="mt-3 flex items-center justify-between text-sm text-muted">
                <span>推荐加购</span>
                <span>{bumpSelected ? "已勾选" : "未选择"}</span>
              </div>
            </div>

            <div className="mt-6">
              <PrimaryButton>立即购买</PrimaryButton>
            </div>
            <p className="mt-4 flex items-center justify-center gap-2 text-xs text-muted">
              <Lock size={14} />
              安全结账 · 购买后即可下载
            </p>
          </div>
        </aside>
      </section>

      <section className="relative z-10 mx-auto grid max-w-7xl gap-6 px-5 pb-20 sm:px-8 lg:grid-cols-[1fr_420px] lg:px-10">
        <div className="rounded-[2rem] border border-linen bg-[#FCFAF6] p-6 sm:p-8">
          <h2 className="text-2xl font-semibold">这份指南帮你把“重复”看成一张地图。</h2>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
            它不要求你马上变好，也不把问题简单归因于你不够努力。它会帮你整理触发源、反应链、信念根系与能量耗散点，让你从混乱复盘进入清晰观察。
          </p>
          <p className="mt-4 max-w-3xl text-base leading-8 text-muted">
            加购模板则负责更具体的一步：当你看见旧模式之后，下一次开口时，可以直接换一种更稳定的表达方式。
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            {[...insightTags, ...dialogueTemplates.slice(0, 4)].map((tag) => (
              <span key={tag} className="rounded-full border border-linen bg-paper px-4 py-2 text-sm text-muted">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {faq.map((item) => (
            <details key={item.q} className="group rounded-2xl border border-linen bg-[#FCFAF6] p-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-medium">
                <span>{item.q}</span>
                <ChevronDown className="shrink-0 text-clay transition group-open:rotate-180" size={18} />
              </summary>
              <p className="mt-4 text-sm leading-7 text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById("root")).render(<App />);
