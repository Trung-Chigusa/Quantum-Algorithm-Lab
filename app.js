const text = {
  vi: {
    appTitle: "Quantum Algorithm Lab",
    appTagline: "Mô phỏng Grover và Shor bằng hình ảnh, bước chạy và diễn giải song ngữ.",
    navGrover: "Grover",
    navGroverSub: "Khuếch đại xác suất tìm kiếm",
    navShor: "Shor",
    navShorSub: "Tìm chu kỳ để phân tích thừa số",
    controlsTitle: "Điều khiển mô phỏng",
    methodKicker: "Phương thức hoạt động",
    conceptKicker: "Bảng thuật ngữ",
    buttons: {
      reset: "Đặt lại",
      prev: "Lùi bước",
      next: "Tiến bước",
      run: "Chạy đến kết quả",
    },
    grover: {
      label: "Thuật toán tìm kiếm lượng tử",
      title: "Grover's Algorithm",
      subtitle:
        "Tìm một mục được đánh dấu trong không gian chưa sắp xếp bằng cách làm biên độ của mục đó lớn dần sau mỗi vòng lặp.",
      controlsHint: "Chọn kích thước không gian và mục tiêu, rồi quan sát oracle + diffusion khuếch đại xác suất.",
      diagramHeading: "Sơ đồ mạch Grover",
      diagramSubheading: "Hadamard tạo chồng chập, oracle đổi pha mục tiêu, diffusion phản xạ quanh trung bình.",
      visualHeading: "Biên độ và xác suất",
      visualSubheading: "Thanh trên trục giữa là biên độ; thanh dưới là xác suất đo từng mục.",
      stepsHeading: "Diễn giải từng bước",
      stepsSubheading: "Một vòng Grover gồm hai thao tác: oracle và diffusion.",
      controls: {
        size: "Không gian tìm kiếm",
        target: "Mục được đánh dấu",
        stage: "Bước hiện tại",
      },
      metrics: {
        success: "Xác suất trúng",
        iteration: "Vòng hoàn tất",
        target: "Mục tiêu",
        average: "Biên độ TB",
      },
      stageNames: {
        initial: "Chồng chập đều",
        oracle: "Oracle đổi pha",
        diffusion: "Diffusion khuếch đại",
      },
      status: {
        initial:
          "Mọi mục bắt đầu với cùng biên độ. Nếu đo ngay, cơ hội trúng mục tiêu chỉ là 1/N.",
        oracle:
          "Oracle nhận biết mục tiêu và lật dấu biên độ của riêng mục đó. Xác suất chưa đổi, nhưng pha đã được đánh dấu.",
        diffusion:
          "Diffusion phản xạ mọi biên độ quanh giá trị trung bình. Biên độ âm của mục tiêu bật lên cao hơn phần còn lại.",
      },
      circuit: {
        input: "|0...0>",
        hadamard: "H trên mọi qubit",
        oracle: "Oracle O_f",
        diffusion: "Diffusion D",
        repeat: "Lặp ~π/4√N",
        measure: "Đo",
      },
      steps: [
        {
          title: "Tạo chồng chập",
          body: "Hadamard trải xác suất đều lên tất cả đáp án có thể.",
        },
        {
          title: "Đánh dấu bằng pha",
          body: "Oracle không nói đáp án là gì; nó chỉ lật pha của đáp án đúng.",
        },
        {
          title: "Phản xạ quanh trung bình",
          body: "Diffusion biến khác biệt pha thành biên độ lớn hơn cho mục tiêu.",
        },
        {
          title: "Đo trạng thái",
          body: "Sau số vòng gần tối ưu, mục tiêu có xác suất xuất hiện cao nhất.",
        },
      ],
      methodTitle: "Grover hoạt động như thế nào?",
      method: [
        "Grover không thử từng phần tử. Nó đặt toàn bộ không gian tìm kiếm vào chồng chập, nghĩa là mọi ứng viên cùng hiện diện trong một trạng thái lượng tử.",
        "Oracle chỉ thực hiện một việc rất tinh tế: đổi dấu pha của đáp án đúng. Dấu pha này chưa làm xác suất thay đổi, nhưng nó tạo khác biệt để bước sau khai thác.",
        "Diffusion phản xạ biên độ quanh trung bình. Vì mục tiêu vừa bị lật pha, phản xạ này nâng biên độ của mục tiêu và hạ nhẹ các mục khác. Lặp lại khoảng π/4√N lần sẽ cho lợi thế căn bậc hai so với tìm kiếm cổ điển.",
      ],
      concepts: [
        {
          term: "Biên độ",
          body: "Một số có dấu; bình phương độ lớn của nó là xác suất đo được trạng thái.",
        },
        {
          term: "Oracle",
          body: "Hộp đen kiểm tra đáp án và lật pha trạng thái đúng mà không tiết lộ trực tiếp vị trí.",
        },
        {
          term: "Diffusion",
          body: "Phép phản xạ quanh trung bình, còn gọi là inversion about the mean.",
        },
      ],
    },
    shor: {
      label: "Thuật toán phân tích thừa số",
      title: "Shor's Algorithm",
      subtitle:
        "Biến bài toán phân tích số nguyên thành bài toán tìm chu kỳ, rồi dùng giao thoa lượng tử để đọc chu kỳ đó.",
      controlsHint: "Chọn số N cần phân tích và cơ số a. Mô phỏng sẽ tìm chu kỳ của a^x mod N.",
      diagramHeading: "Sơ đồ mạch Shor",
      diagramSubheading: "Phần lượng tử tìm chu kỳ; phần cổ điển dùng gcd để tách N thành thừa số.",
      visualHeading: "Chu kỳ modular và đỉnh QFT",
      visualSubheading: "Dãy a^x mod N lặp theo chu kỳ r; QFT gom xác suất về các đỉnh liên quan đến 1/r.",
      stepsHeading: "Diễn giải từng bước",
      stepsSubheading: "Shor là một vòng phối hợp giữa chọn a, tìm chu kỳ và xử lý gcd.",
      controls: {
        number: "Số cần phân tích N",
        base: "Cơ số a",
        stage: "Bước hiện tại",
      },
      metrics: {
        number: "N",
        base: "a",
        period: "Chu kỳ r",
        factors: "Thừa số",
      },
      status: {
        choose:
          "Chọn a nhỏ hơn N. Nếu gcd(a, N) lớn hơn 1 thì đã tìm thấy thừa số ngay bằng cổ điển.",
        sequence:
          "Tính dãy a^x mod N. Dãy này lặp lại; độ dài đoạn lặp là chu kỳ r.",
        qft:
          "Thanh đỉnh mô phỏng nơi QFT tập trung xác suất. Từ các đỉnh này, thuật toán suy ra r.",
        gcd:
          "Nếu r chẵn, tính gcd(a^(r/2)-1, N) và gcd(a^(r/2)+1, N). Hai gcd thường là thừa số không tầm thường.",
        result:
          "Kết quả cuối cùng đến từ xử lý cổ điển sau khi phần lượng tử cung cấp chu kỳ.",
      },
      circuit: {
        top: "Thanh ghi pha",
        bottom: "Thanh ghi giá trị",
        hadamard: "H",
        modexp: "U_a: |x>|1> → |x>|a^x mod N>",
        qft: "QFT⁻¹",
        measure: "Đo",
        gcd: "gcd cổ điển",
      },
      steps: [
        {
          title: "Chọn cơ số",
          body: "Lấy a ngẫu nhiên sao cho 1 < a < N; kiểm tra gcd trước.",
        },
        {
          title: "Tạo hàm tuần hoàn",
          body: "Hàm f(x)=a^x mod N lặp lại với chu kỳ r cần tìm.",
        },
        {
          title: "Giao thoa bằng QFT",
          body: "QFT làm các giá trị hợp pha chồng lên thành đỉnh xác suất.",
        },
        {
          title: "Tách thừa số",
          body: "Dùng r để tạo hai biểu thức gcd dẫn đến các thừa số của N.",
        },
      ],
      methodTitle: "Shor hoạt động như thế nào?",
      method: [
        "Shor dựa trên nhận xét: nếu tìm được chu kỳ r của a^x mod N, ta có thể suy ra thừa số của N bằng các phép gcd thông thường.",
        "Phần lượng tử không trực tiếp nhả ra thừa số. Nó tạo chồng chập nhiều giá trị x, tính a^x mod N song song theo nghĩa lượng tử, rồi dùng QFT để biến tính tuần hoàn thành các đỉnh đo được.",
        "Sau khi suy ra r, bước cổ điển kiểm tra r có chẵn không và tính gcd(a^(r/2)-1, N), gcd(a^(r/2)+1, N). Khi may mắn, hai số này là các thừa số không tầm thường.",
      ],
      concepts: [
        {
          term: "Chu kỳ r",
          body: "Số nguyên nhỏ nhất sao cho a^r ≡ 1 (mod N). Đây là mảnh thông tin lượng tử cần tìm.",
        },
        {
          term: "QFT",
          body: "Quantum Fourier Transform; phép biến đổi làm cấu trúc tuần hoàn hiện thành các đỉnh xác suất.",
        },
        {
          term: "gcd",
          body: "Ước chung lớn nhất. Shor dùng gcd để biến chu kỳ thành thừa số thật của N.",
        },
      ],
      directFactor: "Tìm thấy thừa số trực tiếp",
      nonTrivial: "Thừa số không tầm thường",
      tryAnother: "Cặp N và a này không cho thừa số tốt; hãy thử cơ số khác.",
    },
  },
  en: {
    appTitle: "Quantum Algorithm Lab",
    appTagline: "Visual, step-by-step simulations of Grover and Shor in English and Vietnamese.",
    navGrover: "Grover",
    navGroverSub: "Amplify search probability",
    navShor: "Shor",
    navShorSub: "Find periods to factor numbers",
    controlsTitle: "Simulation controls",
    methodKicker: "How it works",
    conceptKicker: "Concept sheet",
    buttons: {
      reset: "Reset",
      prev: "Previous",
      next: "Next",
      run: "Run to result",
    },
    grover: {
      label: "Quantum search algorithm",
      title: "Grover's Algorithm",
      subtitle:
        "Find a marked item in an unsorted space by making its probability amplitude grow after each iteration.",
      controlsHint: "Choose the search space and target, then watch oracle + diffusion amplify the answer.",
      diagramHeading: "Grover circuit map",
      diagramSubheading: "Hadamards create superposition, the oracle flips the target phase, diffusion reflects around the mean.",
      visualHeading: "Amplitudes and probabilities",
      visualSubheading: "Bars around the center line are amplitudes; lower bars are measurement probabilities.",
      stepsHeading: "Step-by-step explanation",
      stepsSubheading: "One Grover iteration has two moves: oracle and diffusion.",
      controls: {
        size: "Search space",
        target: "Marked item",
        stage: "Current step",
      },
      metrics: {
        success: "Hit probability",
        iteration: "Completed loops",
        target: "Target",
        average: "Mean amplitude",
      },
      stageNames: {
        initial: "Uniform superposition",
        oracle: "Oracle phase flip",
        diffusion: "Diffusion amplification",
      },
      status: {
        initial:
          "Every item starts with the same amplitude. Measuring now would hit the target with only 1/N probability.",
        oracle:
          "The oracle recognizes the target and flips only its amplitude sign. Probability has not changed yet, but the phase is marked.",
        diffusion:
          "Diffusion reflects every amplitude around the mean. The target's negative amplitude rebounds above the rest.",
      },
      circuit: {
        input: "|0...0>",
        hadamard: "H on all qubits",
        oracle: "Oracle O_f",
        diffusion: "Diffusion D",
        repeat: "Repeat ~π/4√N",
        measure: "Measure",
      },
      steps: [
        {
          title: "Create superposition",
          body: "Hadamards spread probability evenly across all possible answers.",
        },
        {
          title: "Mark by phase",
          body: "The oracle does not reveal the answer; it only flips the phase of the right answer.",
        },
        {
          title: "Reflect around the mean",
          body: "Diffusion converts that phase difference into a larger target amplitude.",
        },
        {
          title: "Measure the state",
          body: "After near-optimal repeats, the target is the most likely measurement.",
        },
      ],
      methodTitle: "How Grover Works",
      method: [
        "Grover does not test items one at a time. It puts the whole search space into superposition, so all candidates coexist in one quantum state.",
        "The oracle performs one subtle action: it changes the sign of the correct answer's phase. That phase sign does not change probability yet, but it gives diffusion something to exploit.",
        "Diffusion reflects amplitudes around their average. Because the target was phase-flipped, this reflection raises the target amplitude and lowers the others slightly. Repeating about π/4√N times gives a square-root speedup over classical search.",
      ],
      concepts: [
        {
          term: "Amplitude",
          body: "A signed value whose squared magnitude becomes the probability of measuring a state.",
        },
        {
          term: "Oracle",
          body: "A black box that checks the answer and flips the correct state's phase without directly revealing its position.",
        },
        {
          term: "Diffusion",
          body: "Reflection around the average, often called inversion about the mean.",
        },
      ],
    },
    shor: {
      label: "Integer factoring algorithm",
      title: "Shor's Algorithm",
      subtitle:
        "Turn integer factoring into period finding, then use quantum interference to read the period.",
      controlsHint: "Choose the number N to factor and base a. The simulator finds the period of a^x mod N.",
      diagramHeading: "Shor circuit map",
      diagramSubheading: "The quantum part finds a period; the classical part uses gcd to split N into factors.",
      visualHeading: "Modular period and QFT peaks",
      visualSubheading: "The sequence a^x mod N repeats with period r; QFT concentrates probability at peaks related to 1/r.",
      stepsHeading: "Step-by-step explanation",
      stepsSubheading: "Shor combines choosing a base, finding a period, and post-processing with gcd.",
      controls: {
        number: "Number to factor N",
        base: "Base a",
        stage: "Current step",
      },
      metrics: {
        number: "N",
        base: "a",
        period: "Period r",
        factors: "Factors",
      },
      status: {
        choose:
          "Choose a smaller than N. If gcd(a, N) is greater than 1, classical math already found a factor.",
        sequence:
          "Compute the sequence a^x mod N. It repeats; the repeat length is the period r.",
        qft:
          "The peak bars simulate where QFT concentrates probability. From those peaks, the algorithm infers r.",
        gcd:
          "If r is even, compute gcd(a^(r/2)-1, N) and gcd(a^(r/2)+1, N). These often reveal non-trivial factors.",
        result:
          "The final factors come from classical post-processing after the quantum period-finding step.",
      },
      circuit: {
        top: "Phase register",
        bottom: "Value register",
        hadamard: "H",
        modexp: "U_a: |x>|1> → |x>|a^x mod N>",
        qft: "QFT⁻¹",
        measure: "Measure",
        gcd: "Classical gcd",
      },
      steps: [
        {
          title: "Choose a base",
          body: "Pick a random a with 1 < a < N; check gcd first.",
        },
        {
          title: "Build a periodic function",
          body: "The function f(x)=a^x mod N repeats with the hidden period r.",
        },
        {
          title: "Interfere with QFT",
          body: "QFT makes in-phase values pile up into probability peaks.",
        },
        {
          title: "Extract factors",
          body: "Use r to build two gcd expressions that can split N.",
        },
      ],
      methodTitle: "How Shor Works",
      method: [
        "Shor relies on this fact: if we can find the period r of a^x mod N, ordinary gcd calculations can reveal factors of N.",
        "The quantum part does not directly output the factors. It creates a superposition of many x values, computes a^x mod N coherently, then uses QFT to turn periodic structure into measurable peaks.",
        "After r is inferred, classical post-processing checks whether r is even and computes gcd(a^(r/2)-1, N), gcd(a^(r/2)+1, N). When the base is lucky, those are non-trivial factors.",
      ],
      concepts: [
        {
          term: "Period r",
          body: "The smallest positive integer where a^r ≡ 1 (mod N). This is the quantum information we need.",
        },
        {
          term: "QFT",
          body: "Quantum Fourier Transform; it makes periodic structure appear as probability peaks.",
        },
        {
          term: "gcd",
          body: "Greatest common divisor. Shor uses gcd to turn the period into actual factors of N.",
        },
      ],
      directFactor: "Direct factor found",
      nonTrivial: "Non-trivial factors",
      tryAnother: "This N and a pair does not produce useful factors; try another base.",
    },
  },
};

const state = {
  lang: "vi",
  algorithm: "grover",
  grover: {
    n: 8,
    target: 3,
    step: 0,
  },
  shor: {
    n: 15,
    a: 2,
    step: 0,
  },
};

const groverSizes = [4, 8, 16, 32];
const shorNumbers = [15, 21, 33, 35, 39, 55];
const shorStages = ["choose", "sequence", "qft", "gcd", "result"];

const els = {
  metricStrip: document.querySelector("#metricStrip"),
  controls: document.querySelector("#controls"),
  algorithmLabel: document.querySelector("#algorithmLabel"),
  algorithmTitle: document.querySelector("#algorithmTitle"),
  algorithmSubtitle: document.querySelector("#algorithmSubtitle"),
  controlsHint: document.querySelector("#controlsHint"),
  diagramHeading: document.querySelector("#diagramHeading"),
  diagramSubheading: document.querySelector("#diagramSubheading"),
  visualHeading: document.querySelector("#visualHeading"),
  visualSubheading: document.querySelector("#visualSubheading"),
  stepsHeading: document.querySelector("#stepsHeading"),
  stepsSubheading: document.querySelector("#stepsSubheading"),
  circuitDiagram: document.querySelector("#circuitDiagram"),
  visualization: document.querySelector("#visualization"),
  stepList: document.querySelector("#stepList"),
  methodTitle: document.querySelector("#methodTitle"),
  methodCopy: document.querySelector("#methodCopy"),
  conceptList: document.querySelector("#conceptList"),
};

function copy() {
  return text[state.lang];
}

function algorithmCopy() {
  return copy()[state.algorithm];
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatPercent(value) {
  return `${(value * 100).toFixed(value >= 0.995 ? 1 : 2)}%`;
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

function gcd(a, b) {
  let x = Math.abs(a);
  let y = Math.abs(b);
  while (y !== 0) {
    const next = x % y;
    x = y;
    y = next;
  }
  return x;
}

function modPow(base, exponent, modulus) {
  let result = 1;
  let b = base % modulus;
  let e = exponent;
  while (e > 0) {
    if (e % 2 === 1) {
      result = (result * b) % modulus;
    }
    b = (b * b) % modulus;
    e = Math.floor(e / 2);
  }
  return result;
}

function groverMaxIterations(n) {
  return Math.max(1, Math.round((Math.PI / 4) * Math.sqrt(n)));
}

function groverMaxStep() {
  return groverMaxIterations(state.grover.n) * 2;
}

function groverStage(step) {
  if (step === 0) {
    return "initial";
  }
  return step % 2 === 1 ? "oracle" : "diffusion";
}

function groverAmplitudes(n, target, step) {
  let amplitudes = Array.from({ length: n }, () => 1 / Math.sqrt(n));
  for (let currentStep = 1; currentStep <= step; currentStep += 1) {
    if (currentStep % 2 === 1) {
      amplitudes[target] *= -1;
    } else {
      const average = amplitudes.reduce((sum, amp) => sum + amp, 0) / n;
      amplitudes = amplitudes.map((amp) => 2 * average - amp);
    }
  }
  return amplitudes;
}

function shorBaseOptions(n) {
  return Array.from({ length: Math.min(n - 2, 24) }, (_, index) => index + 2);
}

function findPeriod(a, n) {
  if (gcd(a, n) !== 1) {
    return null;
  }
  let value = 1;
  for (let r = 1; r <= n * 2; r += 1) {
    value = (value * a) % n;
    if (value === 1) {
      return r;
    }
  }
  return null;
}

function analyzeShor(n, a) {
  const direct = gcd(a, n);
  const period = findPeriod(a, n);
  const sequenceLength = period ? Math.min(period * 3 + 1, 42) : Math.min(n + 8, 42);
  const sequence = Array.from({ length: sequenceLength }, (_, x) => modPow(a, x, n));

  if (direct > 1 && direct < n) {
    return {
      n,
      a,
      direct,
      period: null,
      sequence,
      halfPower: null,
      factors: [direct, n / direct],
      useful: true,
    };
  }

  let factors = [];
  let halfPower = null;
  let useful = false;
  if (period && period % 2 === 0) {
    halfPower = modPow(a, period / 2, n);
    const left = gcd(halfPower - 1, n);
    const right = gcd(halfPower + 1, n);
    factors = [left, right].filter((factor) => factor > 1 && factor < n);
    useful = factors.length > 0;
  }

  return {
    n,
    a,
    direct: null,
    period,
    sequence,
    halfPower,
    factors: [...new Set(factors)],
    useful,
  };
}

function translateStaticText() {
  document.documentElement.lang = state.lang;
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    const value = copy()[key];
    if (typeof value === "string") {
      node.textContent = value;
    }
  });

  document.querySelectorAll("[data-lang]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.lang === state.lang);
  });

  document.querySelectorAll("[data-algo]").forEach((button) => {
    button.classList.toggle("is-active", button.dataset.algo === state.algorithm);
  });
}

function render() {
  translateStaticText();
  const data = algorithmCopy();
  els.algorithmLabel.textContent = data.label;
  els.algorithmTitle.textContent = data.title;
  els.algorithmSubtitle.textContent = data.subtitle;
  els.controlsHint.textContent = data.controlsHint;
  els.diagramHeading.textContent = data.diagramHeading;
  els.diagramSubheading.textContent = data.diagramSubheading;
  els.visualHeading.textContent = data.visualHeading;
  els.visualSubheading.textContent = data.visualSubheading;
  els.stepsHeading.textContent = data.stepsHeading;
  els.stepsSubheading.textContent = data.stepsSubheading;
  els.methodTitle.textContent = data.methodTitle;
  els.methodCopy.innerHTML = data.method.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("");
  els.conceptList.innerHTML = data.concepts
    .map(
      (item) => `
        <div>
          <dt>${escapeHtml(item.term)}</dt>
          <dd>${escapeHtml(item.body)}</dd>
        </div>
      `,
    )
    .join("");

  if (state.algorithm === "grover") {
    renderGrover();
  } else {
    renderShor();
  }
}

function renderMetrics(items) {
  els.metricStrip.innerHTML = items
    .map(
      (item) => `
        <div class="metric">
          <span>${escapeHtml(item.label)}</span>
          <strong>${escapeHtml(item.value)}</strong>
        </div>
      `,
    )
    .join("");
}

function renderGrover() {
  const data = algorithmCopy();
  const { n, target, step } = state.grover;
  const amplitudes = groverAmplitudes(n, target, step);
  const targetProbability = amplitudes[target] ** 2;
  const average = amplitudes.reduce((sum, amp) => sum + amp, 0) / n;
  const stage = groverStage(step);
  const completedLoops = Math.floor(step / 2);
  const maxLoops = groverMaxIterations(n);

  renderMetrics([
    { label: data.metrics.success, value: formatPercent(targetProbability) },
    { label: data.metrics.iteration, value: `${completedLoops}/${maxLoops}` },
    { label: data.metrics.target, value: `|${target}⟩` },
    { label: data.metrics.average, value: average.toFixed(3) },
  ]);

  els.controls.innerHTML = `
    <div class="control-grid">
      <label class="field">
        <span>${escapeHtml(data.controls.size)}</span>
        <select id="groverSize">
          ${groverSizes
            .map((size) => `<option value="${size}" ${size === n ? "selected" : ""}>N = ${size}</option>`)
            .join("")}
        </select>
      </label>
      <label class="field">
        <span>${escapeHtml(data.controls.target)}</span>
        <input id="groverTarget" type="number" min="0" max="${n - 1}" value="${target}" />
      </label>
      <label class="field">
        <span>${escapeHtml(data.controls.stage)}</span>
        <select id="groverStep">
          ${Array.from({ length: groverMaxStep() + 1 }, (_, optionStep) => {
            const optionStage = data.stageNames[groverStage(optionStep)];
            return `<option value="${optionStep}" ${optionStep === step ? "selected" : ""}>${optionStep}: ${escapeHtml(optionStage)}</option>`;
          }).join("")}
        </select>
      </label>
      <div class="button-row">
        <button class="action-button" type="button" data-action="reset">${escapeHtml(copy().buttons.reset)}</button>
        <button class="action-button" type="button" data-action="prev" ${step === 0 ? "disabled" : ""}>${escapeHtml(copy().buttons.prev)}</button>
        <button class="action-button" type="button" data-action="next" ${step === groverMaxStep() ? "disabled" : ""}>${escapeHtml(copy().buttons.next)}</button>
        <button class="action-button primary" type="button" data-action="run">${escapeHtml(copy().buttons.run)}</button>
      </div>
    </div>
  `;

  els.circuitDiagram.innerHTML = renderGroverCircuit(data);
  els.visualization.innerHTML = `
    ${renderGroverChart(amplitudes, target)}
    <div class="status-card">
      <strong>${escapeHtml(data.stageNames[stage])}</strong>
      <span>${escapeHtml(data.status[stage])}</span>
    </div>
    <div class="math-strip">
      <span class="math-chip">N = ${n}</span>
      <span class="math-chip">target = |${target}⟩</span>
      <span class="math-chip">P(target) = ${formatPercent(targetProbability)}</span>
      <span class="math-chip">iterations ≈ round(π/4√N) = ${maxLoops}</span>
    </div>
  `;
  renderSteps(data.steps, Math.min(3, stage === "initial" ? 0 : stage === "oracle" ? 1 : step === groverMaxStep() ? 3 : 2));
}

function renderGroverCircuit(data) {
  const labels = data.circuit;
  return `
    <svg class="circuit-svg" viewBox="0 0 760 250" role="img" aria-label="${escapeHtml(data.diagramHeading)}">
      <line class="svg-wire" x1="40" y1="72" x2="718" y2="72" />
      <line class="svg-wire" x1="40" y1="124" x2="718" y2="124" />
      <line class="svg-wire" x1="40" y1="176" x2="718" y2="176" />
      <text class="svg-small" x="44" y="38">${escapeHtml(labels.input)}</text>
      <rect class="svg-gate svg-gate-strong" x="90" y="43" width="92" height="158" rx="8" />
      <text class="svg-label" x="136" y="102">${escapeHtml(labels.hadamard)}</text>
      <text class="svg-small" x="136" y="136">|s⟩</text>
      <rect class="svg-gate svg-gate-rose" x="232" y="43" width="118" height="158" rx="8" />
      <text class="svg-label" x="291" y="102">${escapeHtml(labels.oracle)}</text>
      <text class="svg-small" x="291" y="136">phase flip</text>
      <rect class="svg-gate svg-gate-warm" x="396" y="43" width="118" height="158" rx="8" />
      <text class="svg-label" x="455" y="102">${escapeHtml(labels.diffusion)}</text>
      <text class="svg-small" x="455" y="136">2|s⟩⟨s|-I</text>
      <path d="M548 74 C590 26 650 26 690 74" fill="none" stroke="#0f766e" stroke-width="3" />
      <path d="M689 74 l-16 -2 l9 -13" fill="none" stroke="#0f766e" stroke-width="3" />
      <text class="svg-small" x="616" y="38">${escapeHtml(labels.repeat)}</text>
      <rect class="svg-gate" x="632" y="96" width="74" height="56" rx="8" />
      <text class="svg-label" x="669" y="124">${escapeHtml(labels.measure)}</text>
    </svg>
  `;
}

function renderGroverChart(amplitudes, target) {
  const width = 760;
  const height = 340;
  const left = 36;
  const right = 724;
  const center = 142;
  const maxBarHeight = 94;
  const n = amplitudes.length;
  const available = right - left;
  const gap = n <= 16 ? 8 : 4;
  const barWidth = Math.max(8, available / n - gap);
  const maxAmplitude = Math.max(0.34, ...amplitudes.map((amp) => Math.abs(amp))) * 1.05;

  const amplitudeBars = amplitudes
    .map((amp, index) => {
      const x = left + index * (available / n) + gap / 2;
      const h = Math.max(2, (Math.abs(amp) / maxAmplitude) * maxBarHeight);
      const y = amp >= 0 ? center - h : center;
      const className = index === target ? "bar-target" : amp >= 0 ? "bar-positive" : "bar-negative";
      const labelY = amp >= 0 ? y - 9 : y + h + 14;
      return `
        <rect class="${className}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${barWidth.toFixed(2)}" height="${h.toFixed(2)}" rx="4" />
        <text class="svg-small" x="${(x + barWidth / 2).toFixed(2)}" y="${labelY.toFixed(2)}">${amp.toFixed(2)}</text>
      `;
    })
    .join("");

  const probabilityBars = amplitudes
    .map((amp, index) => {
      const probability = amp ** 2;
      const x = left + index * (available / n) + gap / 2;
      const h = Math.max(2, probability * 78);
      const y = 296 - h;
      const className = index === target ? "bar-target" : "bar-faint";
      return `
        <rect class="${className}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${barWidth.toFixed(2)}" height="${h.toFixed(2)}" rx="4" />
        <text class="svg-small" x="${(x + barWidth / 2).toFixed(2)}" y="316">${index}</text>
      `;
    })
    .join("");

  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Grover amplitude chart">
      <line class="chart-gridline" x1="${left}" y1="48" x2="${right}" y2="48" />
      <line class="chart-gridline" x1="${left}" y1="236" x2="${right}" y2="236" />
      <line class="chart-axis" x1="${left}" y1="${center}" x2="${right}" y2="${center}" />
      <text class="svg-small" x="94" y="24">amplitude</text>
      <text class="svg-small" x="102" y="222">probability</text>
      ${amplitudeBars}
      <line class="chart-axis" x1="${left}" y1="296" x2="${right}" y2="296" />
      ${probabilityBars}
    </svg>
  `;
}

function renderShor() {
  const data = algorithmCopy();
  const { n, a, step } = state.shor;
  const result = analyzeShor(n, a);
  const factorLabel = result.factors.length ? result.factors.join(" × ") : "—";

  renderMetrics([
    { label: data.metrics.number, value: String(n) },
    { label: data.metrics.base, value: String(a) },
    { label: data.metrics.period, value: result.period ? String(result.period) : result.direct ? "gcd" : "—" },
    { label: data.metrics.factors, value: factorLabel },
  ]);

  els.controls.innerHTML = `
    <div class="control-grid">
      <label class="field">
        <span>${escapeHtml(data.controls.number)}</span>
        <select id="shorNumber">
          ${shorNumbers
            .map((number) => `<option value="${number}" ${number === n ? "selected" : ""}>N = ${number}</option>`)
            .join("")}
        </select>
      </label>
      <label class="field">
        <span>${escapeHtml(data.controls.base)}</span>
        <select id="shorBase">
          ${shorBaseOptions(n)
            .map((base) => {
              const baseGcd = gcd(base, n);
              const note = baseGcd > 1 ? ` gcd=${baseGcd}` : "";
              return `<option value="${base}" ${base === a ? "selected" : ""}>a = ${base}${note}</option>`;
            })
            .join("")}
        </select>
      </label>
      <label class="field">
        <span>${escapeHtml(data.controls.stage)}</span>
        <select id="shorStep">
          ${shorStages
            .map((stage, index) => `<option value="${index}" ${index === step ? "selected" : ""}>${index}: ${escapeHtml(data.status[stage].slice(0, 34))}...</option>`)
            .join("")}
        </select>
      </label>
      <div class="button-row">
        <button class="action-button" type="button" data-action="reset">${escapeHtml(copy().buttons.reset)}</button>
        <button class="action-button" type="button" data-action="prev" ${step === 0 ? "disabled" : ""}>${escapeHtml(copy().buttons.prev)}</button>
        <button class="action-button" type="button" data-action="next" ${step === shorStages.length - 1 ? "disabled" : ""}>${escapeHtml(copy().buttons.next)}</button>
        <button class="action-button primary" type="button" data-action="run">${escapeHtml(copy().buttons.run)}</button>
      </div>
    </div>
  `;

  const activeStage = shorStages[step];
  els.circuitDiagram.innerHTML = renderShorCircuit(data);
  els.visualization.innerHTML = `
    ${renderShorSequence(result)}
    ${renderQftPeaks(result)}
    <div class="status-card">
      <strong>${escapeHtml(stageTitle(data, activeStage, result))}</strong>
      <span>${escapeHtml(data.status[activeStage])}</span>
    </div>
    ${renderShorMath(data, result)}
  `;
  renderSteps(data.steps, Math.min(step, 3));
}

function stageTitle(data, stage, result) {
  if (result.direct) {
    return data.directFactor;
  }
  if (stage === "result" && result.useful) {
    return data.nonTrivial;
  }
  if (stage === "result" && !result.useful) {
    return data.tryAnother;
  }
  return data.status[stage].split(".")[0];
}

function renderShorCircuit(data) {
  const labels = data.circuit;
  return `
    <svg class="circuit-svg" viewBox="0 0 760 250" role="img" aria-label="${escapeHtml(data.diagramHeading)}">
      <line class="svg-wire" x1="46" y1="84" x2="716" y2="84" />
      <line class="svg-wire" x1="46" y1="166" x2="716" y2="166" />
      <text class="svg-small" x="90" y="54">${escapeHtml(labels.top)}</text>
      <text class="svg-small" x="90" y="196">${escapeHtml(labels.bottom)}</text>
      <rect class="svg-gate svg-gate-strong" x="144" y="58" width="58" height="52" rx="8" />
      <text class="svg-label" x="173" y="84">${escapeHtml(labels.hadamard)}</text>
      <rect class="svg-gate svg-gate-warm" x="246" y="50" width="198" height="132" rx="8" />
      <text class="svg-label" x="345" y="98">${escapeHtml(labels.modexp)}</text>
      <text class="svg-small" x="345" y="130">periodic entanglement</text>
      <rect class="svg-gate svg-gate-rose" x="492" y="58" width="88" height="52" rx="8" />
      <text class="svg-label" x="536" y="84">${escapeHtml(labels.qft)}</text>
      <rect class="svg-gate" x="624" y="58" width="74" height="52" rx="8" />
      <text class="svg-label" x="661" y="84">${escapeHtml(labels.measure)}</text>
      <path d="M661 110 L661 146 L626 146" fill="none" stroke="#7a8797" stroke-width="2" />
      <rect class="svg-gate" x="540" y="138" width="86" height="56" rx="8" />
      <text class="svg-label" x="583" y="166">${escapeHtml(labels.gcd)}</text>
    </svg>
  `;
}

function renderShorSequence(result) {
  const width = 760;
  const height = 260;
  const left = 42;
  const right = 722;
  const top = 34;
  const bottom = 206;
  const plotWidth = right - left;
  const plotHeight = bottom - top;
  const values = result.sequence;
  const maxValue = Math.max(...values, result.n - 1);
  const xFor = (index) => left + (index / Math.max(1, values.length - 1)) * plotWidth;
  const yFor = (value) => bottom - (value / maxValue) * plotHeight;

  const periodBands = result.period
    ? values
        .map((_, index) => {
          if (index % result.period !== 0) {
            return "";
          }
          const x = xFor(index);
          const nextX = xFor(Math.min(index + result.period, values.length - 1));
          return `<rect class="period-band" x="${x.toFixed(2)}" y="${top}" width="${Math.max(2, nextX - x).toFixed(2)}" height="${plotHeight}" />`;
        })
        .join("")
    : "";

  const path = values
    .map((value, index) => `${index === 0 ? "M" : "L"} ${xFor(index).toFixed(2)} ${yFor(value).toFixed(2)}`)
    .join(" ");

  const dots = values
    .map((value, index) => {
      const label = values.length <= 26 || index % 2 === 0 ? `<text class="svg-small" x="${xFor(index).toFixed(2)}" y="232">${index}</text>` : "";
      return `
        <circle class="point-dot" cx="${xFor(index).toFixed(2)}" cy="${yFor(value).toFixed(2)}" r="4.4" />
        ${label}
      `;
    })
    .join("");

  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="Shor modular sequence chart">
      <text class="svg-small" x="112" y="18">a^x mod N</text>
      <line class="chart-axis" x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" />
      <line class="chart-axis" x1="${left}" y1="${top}" x2="${left}" y2="${bottom}" />
      <line class="chart-gridline" x1="${left}" y1="${yFor(maxValue / 2).toFixed(2)}" x2="${right}" y2="${yFor(maxValue / 2).toFixed(2)}" />
      ${periodBands}
      <path class="point-line" d="${path}" />
      ${dots}
      <text class="svg-small" x="${left - 16}" y="${bottom}">0</text>
      <text class="svg-small" x="${left - 18}" y="${top}">${maxValue}</text>
      <text class="svg-small" x="${right - 8}" y="232">x</text>
    </svg>
  `;
}

function renderQftPeaks(result) {
  const width = 760;
  const height = 164;
  const left = 36;
  const right = 724;
  const bottom = 132;
  const bins = 32;
  const band = (right - left) / bins;
  const r = result.period || 1;
  const bars = Array.from({ length: bins }, (_, k) => {
    let closest = 1;
    if (result.period) {
      for (let s = 0; s < r; s += 1) {
        const target = s / r;
        const distance = Math.abs(k / bins - target);
        closest = Math.min(closest, distance, 1 - distance);
      }
    }
    const intensity = result.period ? Math.exp(-Math.pow(closest * 28, 2)) : 0.05;
    const h = Math.max(4, intensity * 94);
    const x = left + k * band + 2;
    const y = bottom - h;
    return `
      <rect class="${intensity > 0.45 ? "bar-target" : "bar-faint"}" x="${x.toFixed(2)}" y="${y.toFixed(2)}" width="${Math.max(4, band - 4).toFixed(2)}" height="${h.toFixed(2)}" rx="3" />
    `;
  }).join("");

  return `
    <svg class="chart-svg" viewBox="0 0 ${width} ${height}" role="img" aria-label="QFT peak chart">
      <text class="svg-small" x="126" y="20">QFT probability peaks</text>
      <line class="chart-axis" x1="${left}" y1="${bottom}" x2="${right}" y2="${bottom}" />
      ${bars}
      <text class="svg-small" x="${left}" y="152">0</text>
      <text class="svg-small" x="${right}" y="152">phase</text>
    </svg>
  `;
}

function renderShorMath(data, result) {
  const chips = [
    `<span class="math-chip">N = ${result.n}</span>`,
    `<span class="math-chip">a = ${result.a}</span>`,
  ];

  if (result.direct) {
    chips.push(`<span class="math-chip">gcd(${result.a}, ${result.n}) = ${result.direct}</span>`);
  } else {
    chips.push(`<span class="math-chip">r = ${result.period || "?"}</span>`);
    if (result.halfPower !== null) {
      chips.push(`<span class="math-chip">a^(r/2) mod N = ${result.halfPower}</span>`);
      chips.push(`<span class="math-chip">gcd(${result.halfPower} - 1, ${result.n})</span>`);
      chips.push(`<span class="math-chip">gcd(${result.halfPower} + 1, ${result.n})</span>`);
    }
  }

  const factorBoxes = result.factors.length
    ? `
      <div class="factor-result">
        ${result.factors
          .map(
            (factor) => `
              <div class="factor-box">
                <span>${escapeHtml(data.metrics.factors)}</span>
                <strong>${factor}</strong>
              </div>
            `,
          )
          .join("")}
      </div>
    `
    : "";

  return `
    <div class="math-strip">
      ${chips.join("")}
    </div>
    ${factorBoxes}
  `;
}

function renderSteps(steps, activeIndex) {
  els.stepList.innerHTML = steps
    .map(
      (step, index) => `
        <article class="step-item ${index === activeIndex ? "is-active" : ""}">
          <div class="step-number">${index + 1}</div>
          <h4>${escapeHtml(step.title)}</h4>
          <p>${escapeHtml(step.body)}</p>
        </article>
      `,
    )
    .join("");
}

document.addEventListener("click", (event) => {
  const langButton = event.target.closest("[data-lang]");
  if (langButton) {
    state.lang = langButton.dataset.lang;
    render();
    return;
  }

  const algorithmButton = event.target.closest("[data-algo]");
  if (algorithmButton) {
    state.algorithm = algorithmButton.dataset.algo;
    render();
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (!actionButton) {
    return;
  }

  if (state.algorithm === "grover") {
    const maxStep = groverMaxStep();
    if (actionButton.dataset.action === "reset") {
      state.grover.step = 0;
    }
    if (actionButton.dataset.action === "prev") {
      state.grover.step = clamp(state.grover.step - 1, 0, maxStep);
    }
    if (actionButton.dataset.action === "next") {
      state.grover.step = clamp(state.grover.step + 1, 0, maxStep);
    }
    if (actionButton.dataset.action === "run") {
      state.grover.step = maxStep;
    }
  } else {
    const maxStep = shorStages.length - 1;
    if (actionButton.dataset.action === "reset") {
      state.shor.step = 0;
    }
    if (actionButton.dataset.action === "prev") {
      state.shor.step = clamp(state.shor.step - 1, 0, maxStep);
    }
    if (actionButton.dataset.action === "next") {
      state.shor.step = clamp(state.shor.step + 1, 0, maxStep);
    }
    if (actionButton.dataset.action === "run") {
      state.shor.step = maxStep;
    }
  }

  render();
});

document.addEventListener("change", (event) => {
  const target = event.target;

  if (target.id === "groverSize") {
    state.grover.n = Number(target.value);
    state.grover.target = clamp(state.grover.target, 0, state.grover.n - 1);
    state.grover.step = 0;
    render();
  }

  if (target.id === "groverTarget") {
    state.grover.target = clamp(Number(target.value), 0, state.grover.n - 1);
    state.grover.step = 0;
    render();
  }

  if (target.id === "groverStep") {
    state.grover.step = clamp(Number(target.value), 0, groverMaxStep());
    render();
  }

  if (target.id === "shorNumber") {
    state.shor.n = Number(target.value);
    const options = shorBaseOptions(state.shor.n);
    state.shor.a = options.includes(state.shor.a) ? state.shor.a : options[0];
    state.shor.step = 0;
    render();
  }

  if (target.id === "shorBase") {
    state.shor.a = Number(target.value);
    state.shor.step = 0;
    render();
  }

  if (target.id === "shorStep") {
    state.shor.step = clamp(Number(target.value), 0, shorStages.length - 1);
    render();
  }
});

render();
