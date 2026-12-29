---
title: notes-on-elliptic-equation-2
date: 2026-12-26
category: miscellaneous/inbox/unclassified
---
# 偏微分方程讲义（第四章 §4.6–4.8）：一般区域上椭圆边值问题的两套存在性理论

**预设读者基础与定位**：本文衔接前篇 [pde-notes-4.1-4.5.md](file:///C:/Users/fresh/.gemini/antigravity/brain/3016f596-10b2-4d84-bd01-ff2cfdbded15/pde-notes-4.1-4.5.md)（假设读者已知 §4.1–4.5 的基本解 $\Phi$、球泊松公式、平均值性质、自动光滑性命题 4.7、强/弱最大值原理定理 4.8–4.9、调和函数导数局部估计定理 4.12 以及 §4.4–4.5 的 Poincaré 与比较原理），并对实分析与泛函分析基础（$L^2$ 完备性、控制收敛定理、Hilbert 空间正交补）有一定了解。全文以详尽自洽的推导为主干，完整覆盖原讲义 §4.6–4.8.4 的全部定义、引理、命题、定理与例子，并修正原讲义中的多处记号笔误与证明缺口。

---

## 导言：前篇留下的核心缺口，与两套截然不同的存在性道路

在 §4.1–4.5 中，我们掌握了拉普拉斯方程与泊松方程的大量性质（唯一性、光滑性、先验估计），但**解的存在性**只解决在了三个高度对称的特殊区域上：全空间 $\mathbb{R}^d$、半空间 $\mathbb{R}^d_+$ 与球 $B_R(0)$。在一般有界区域 $\Omega \subset \mathbb{R}^d$ 上，我们既写不出显式泊松核，也没有理由保证格林函数一定存在。

§4.6–4.8 给出两套完全不同、各具代表性的存在性理论：

1. **佩龙方法（§4.6）与一般域格林函数（§4.7）**：完全依托**最大值原理**与“在任意小球上已经会解拉普拉斯方程（球泊松公式）”这一既有成果。它把一般区域上的解构造成一切“下方垫层”（次调和函数）的上包络，将“内部调和”与“边界连续达到边值”彻底解耦，直接给出一般有界 $C^2$ 区域上拉普拉斯方程的经典解以及格林函数的存在性。
2. **狄利克雷原理与变分直接法（§4.8）**：彻底摆脱最大值原理与球泊松公式，把求解泊松方程 $-\Delta u = f$ 转化为**极小化二次能量泛函** $I[u] = \int_\Omega (\frac{1}{2}|\nabla u|^2 - fu)\,dx$。为确保极小化序列有极限，需要依次引入三块现代 PDE 的基石——弱导数与 Sobolev 空间 $H^1(\Omega)$、Hilbert 空间的弱收敛、以及泛函的弱下半连续性——最终在完全不依赖显式公式与最大值原理的情况下，同时解决 Dirichlet 问题与 Neumann（自由边界）问题弱解的存在性。

### 本篇高频前置工具（干净黑盒）

除前篇 §4.1–4.5 的结论外，后文将直接调用以下四条基础分析工具：

1. **Arzelà–Ascoli 定理**：设 $K \subset \mathbb{R}^d$ 紧致，函数列 $\{f_n\} \subset C(K)$ 在 $K$ 上**一致有界**且**等度连续**（特别地，若 $f_n \in C^1(K)$ 且 $\sup_n \|\nabla f_n\|_{L^\infty(K)} < \infty$，则由中值定理自动等度连续），则 $\{f_n\}$ 必有子列在 $K$ 上一致收敛。
2. **标准磨光核的逼近性质**：设 $\eta \in C_c^\infty(B_1(0))$ 为径向对称、非负且 $\int_{B_1(0)} \eta = 1$ 的标准磨光核（§4.3 命题 4.7 已构造），$\eta_\varepsilon(y) := \varepsilon^{-d}\eta(y/\varepsilon)$。对任意 $f \in L^1_{\mathrm{loc}}(\Omega)$，在紧子集 $K \Subset \Omega$ 上当 $0 < \varepsilon < \operatorname{dist}(K, \partial\Omega)$ 时，$f * \eta_\varepsilon \in C^\infty(K)$，且当 $\varepsilon \to 0^+$ 时有 $f * \eta_\varepsilon \to f$ 于 $L^1(K)$（并几乎处处收敛）。

   此外，由积分定义与 Fubini 定理立得三条常用规则：（i）**卷积转移等式**：因 $\eta_\varepsilon(-y) = \eta_\varepsilon(y)$ 偶对称，对支集在 $K$ 内的测试函数 $\varphi$，交换积分次序得
   $$\int \varphi(x)(f * \eta_\varepsilon)(x)\,dx = \iint \varphi(x)f(y)\eta_\varepsilon(x - y)\,dy\,dx = \int f(y)\!\left(\int \varphi(x)\eta_\varepsilon(y - x)\,dx\right)dy = \int (\varphi * \eta_\varepsilon)(y)f(y)\,dy;$$
   （ii）**$L^1$ 卷积控制**：作换元 $z = x - y$ 并交换积分次序，结合 $\int \eta_\varepsilon = 1$ 得
   $$\|f * \eta_\varepsilon\|_{L^1(K)} \le \int_{\overline{B_\varepsilon(0)}} \eta_\varepsilon(z)\!\left(\int_K |f(x - z)|\,dx\right)dz \le \|f\|_{L^1(K + \overline{B_\varepsilon(0)})};$$
   （iii）**卷积与微分的交换律**：对 $\varphi \in C_c^\infty$，在 $(\varphi * \eta_\varepsilon)(x) = \int \varphi(x - z)\eta_\varepsilon(z)\,dz$ 中对 $x$ 求导直接得 $D^\alpha(\varphi * \eta_\varepsilon) = (D^\alpha\varphi) * \eta_\varepsilon$。
3. **带参数 Cauchy–Young 不等式**：对任意 $a, b \ge 0$ 与 $\varepsilon > 0$，有 $ab \le \frac{1}{2\varepsilon}a^2 + \frac{\varepsilon}{2}b^2$（用于把交叉项里带未知量的平方以小系数 $\varepsilon/2$ 吸收回主能量项）。
4. **Hilbert 空间的弱序列紧性与闭子空间的弱闭性**：在 Hilbert 空间 $H$ 中，有界序列必有弱收敛子列（见 §4.8.2 定理 4.27 / 命题 4.29）。此外，任何强闭子空间 $M \subset H$ 必在弱收敛下封闭——因为 $M = (M^\perp)^\perp$，若 $v_n \in M$ 且 $v_n \rightharpoonup v_*$，则对任意 $w \in M^\perp$ 有 $\langle v_*, w\rangle = \lim_{n\to\infty}\langle v_n, w\rangle = 0$，故 $v_* \in (M^\perp)^\perp = M$。

---

# 4.6 佩龙方法（Perron's Method）

**目标**：对一般有界区域 $\Omega \subset \mathbb{R}^d$ 与连续边值 $\varphi \in C(\partial\Omega)$，证明拉普拉斯方程 Dirichlet 问题
$$\Delta u = 0 \quad (\text{于 }\Omega), \qquad u = \varphi \quad (\text{于 }\partial\Omega)$$
存在经典解 $u \in C^\infty(\Omega)\cap C(\overline{\Omega})$。

## 1. 核心思想：从一维凸函数上包络到高维“球比较”次调和函数

先看一维情形 $\Omega = (a, b)$：调和函数（$u'' = 0$）就是直线段，而满足 $v'' \ge 0$（即 $-\Delta v \le 0$）的函数正是**凸函数**——它的几何特征是：在任意子区间上，曲线总“垂”在连接两端点的弦（调和函数）的下方。

若固定端点值 $\varphi(a), \varphi(b)$，考察所有在端点处不超过 $\varphi$ 的连续凸函数，把它们在每一点取上确界（上包络），得到的恰好就是连接 $(a, \varphi(a))$ 与 $(b, \varphi(b))$ 的那条直线——也就是一维拉普拉斯方程的解！

为什么推广到高维 $\Omega \subset \mathbb{R}^d$ 时也能走通？关键在于：我们虽然不会在一般区域 $\Omega$ 上解拉普拉斯方程，但已经会用 §4.2 的球泊松公式（即由格林表示公式把球面边值与球泊松核积分出来）在**任意闭球 $\overline{B} \subset \Omega$** 上精确求解。只要把一维“落在任意子区间的弦下方”直接替换成高维“落在任意球上的调和函数下方”，就能摆脱对 $C^2$ 光滑性的依赖，使得取两个函数的逐点最大值 $\max(u_1, u_2)$ 和在球内做调和替换都能保留在同一函数类中。

**定义（次调和函数，全篇唯一定义；对应原讲义定义 4.2）**：设 $v \in C(\Omega)$。若对每个满足 $\overline{B} \subset \Omega$ 的球 $B$，以及每个在 $B$ 内调和的函数 $w \in C^2(B)\cap C(\overline{B})$，只要 $v \le w$ 于 $\partial B$ 就必有 $v \le w$ 于 $B$，则称 $v$ 在 $\Omega$ 上是**次调和函数（subharmonic）**。类似地，若 $-v$ 次调和（即 $v \ge w$ 于 $\partial B \implies v \ge w$ 于 $B$），则称 $v$ 是**超调和函数（superharmonic）**。

**等价刻画（对应原讲义定义 4.1）**：当 $v \in C^2(\Omega)$ 时，$v$ 是次调和函数当且仅当 $-\Delta v \le 0$（即 $\Delta v \ge 0$）于 $\Omega$。

*证明*：若 $-\Delta v \le 0$ 且 $w$ 在 $B$ 内调和满足 $v \le w$ 于 $\partial B$，则 $-\Delta(v - w) \le 0$ 于 $B$，由 $C^2$ 次调和函数的弱最大值原理（§4.3 定理 4.8 推论，或 §4.5 无零阶项的 $+\varepsilon|x|^2$ 推论）直接得 $\max_{\overline{B}}(v - w) = \max_{\partial B}(v - w) \le 0$，即 $v \le w$ 于 $B$。

反之，若某点 $x_0 \in \Omega$ 处 $\Delta v(x_0) < 0$，由连续性在充分小球 $B_r(x_0) \Subset \Omega$ 上 $\Delta v < 0$；取 $w$ 为以 $v|_{\partial B_r(x_0)}$ 为边值的球调和解（球泊松公式），则 $w - v$ 满足严格不等式 $-\Delta(w - v) = \Delta v < 0$ 于 $B_r(x_0)$ 且在 $\partial B_r(x_0)$ 上为 $0$。由严格次解的最大值原理（内点不可能取到最大值，否则该点处 $-\Delta(w - v) \ge 0$ 矛盾），$w - v$ 在 $B_r(x_0)$ 内严格小于边界值 $0$，即 $w < v$ 于 $B_r(x_0)$，与次调和定义矛盾。$\square$

顺手记下由定义立得的一条极好性质：**次调和函数对取有限最大封闭**。若 $u_1, u_2 \in C(\Omega)$ 次调和，则 $u := \max(u_1, u_2) \in C(\Omega)$ 仍次调和——因为若调和函数 $w$ 在 $\partial B$ 上满足 $w \ge \max(u_1, u_2)$，则同时有 $w \ge u_1$ 与 $w \ge u_2$ 于 $\partial B$，故在 $B$ 内同时有 $w \ge u_1$ 与 $w \ge u_2$，即 $w \ge \max(u_1, u_2)$。

## 2. 两个基础工具：调和提升与连续比较原理

为了把次调和函数逐步“往上顶”成调和函数，需要在局部球内把“下垂的部分拉平”：

**命题 4.20（调和提升 / Harmonic Lifting）**：设 $u \in C(\overline{\Omega})$ 在 $\Omega$ 中次调和，$B$ 为满足 $\overline{B} \subset \Omega$ 的开球。令 $w \in C(\overline{\Omega})$ 定义为：在 $B$ 内是与 $u$ 同边值的调和函数（由 §4.2 球泊松定理唯一存在），在 $\Omega \setminus B$ 上与 $u$ 相同，即
$$\Delta w = 0 \quad (\text{于 }B), \qquad w = u \quad (\text{于 }\overline{\Omega}\setminus B).$$
称 $w$ 为 $u$ 在球 $B$ 上的**调和提升**。则 $w \ge u$ 于 $\overline{\Omega}$，且 $w$ 在 $\Omega$ 中仍是次调和函数。

**证明**：首先，因 $u$ 次调和且 $w$ 在 $B$ 内调和满足 $w = u$ 于 $\partial B$，由次调和定义立得 $w \ge u$ 于 $B$，而在 $\overline{\Omega}\setminus B$ 上 $w = u$，故处处有 $w \ge u$。

下证 $w$ 次调和。任取球 $B_1$（$\overline{B_1} \subset \Omega$）以及 $B_1$ 上的调和函数 $v \in C^2(B_1)\cap C(\overline{B_1})$，设 $v \ge w$ 于 $\partial B_1$，要证 $v \ge w$ 于 $B_1$。把 $B_1$ 自然拆成 $B_1 \setminus B$ 与 $B_1 \cap B$ 两部分来看：在 $\partial B_1$ 上有 $v \ge w \ge u$，由 $u$ 次调和立得 $v \ge u$ 于整个 $B_1$；而在 $B_1 \setminus B$ 上 $w = u$，因此 $v \ge w$ 在 $B_1 \setminus B$ 上直接成立。

特别地，$\partial B\cap  B_1$ 包含于 $B_1 \setminus B$，其上已有 $v \ge w$；拼上已知 $v \ge w$ 成立的 $\partial B_1$ 部分，可见在交集 $B_1 \cap B$ 的整个边界上都有 $v \ge w$。又 $v$ 与 $w$ 在 $B_1 \cap B$ 内均调和，由调和函数的弱最大值原理（定理 4.8）立得 $v \ge w$ 于 $B_1 \cap B$。两部分合起来即得 $v \ge w$ 于 $B_1$。$\square$

其次，次调和与超调和函数之间也满足比较原理（只需连续性，不需 $C^2$）：

**引理 4.21（次调和/超调和比较原理）**：设 $\Omega$ 为有界开集，$u, v \in C(\overline{\Omega})$ 分别在 $\Omega$ 内次调和、超调和，且 $u \le v$ 于 $\partial\Omega$。则 $u \le v$ 于 $\overline{\Omega}$。

**证明**：先设 $\Omega$ 连通（若 $\Omega$ 不连通，对每个连通分支 $\Omega_0$ 均有 $\partial\Omega_0 \subset \partial\Omega$，逐分支套用即得一般情形）。令 $M := \max_{\overline{\Omega}}(u - v)$，考察最大值点集合
$$D := \{x \in \Omega : u(x) - v(x) = M\} \subset \Omega.$$
因 $u - v$ 连续，$D$ 是 $\Omega$ 的相对闭子集。下面证明 $D$ 也是开集：任取 $x_0 \in D$，对任意满足 $\overline{B_r(x_0)} \subset \Omega$ 的半径 $r > 0$，作 $u, v$ 在球 $B = B_r(x_0)$ 上的调和提升 $\overline{u}, \overline{v}$（对超调和函数 $v$，其调和提升满足 $\overline{v} \le v$）。一方面，在球心处有
$$\overline{u}(x_0) - \overline{v}(x_0) \ge u(x_0) - v(x_0) = M;$$
另一方面，在球面 $\partial B$ 上有 $\overline{u} - \overline{v} = u - v \le M$。因此调和函数 $\overline{u} - \overline{v}$ 在内点 $x_0$ 处达到 $\overline{B}$ 上的最大值 $M$。由调和函数的强最大值原理（定理 4.8），$\overline{u} - \overline{v} \equiv M$ 于 $\overline{B}$，特别地在球面 $\partial B_r(x_0)$ 上有 $u - v = \overline{u} - \overline{v} \equiv M$。因为这对一切充分小的 $r > 0$（例如 $0 < r < r_0$）均成立，球面 $\partial B_r(x_0)$ 的并覆盖整个去心球 $B_{r_0}(x_0)\setminus\{x_0\}$，连同 $x_0 \in D$ 即得 $B_{r_0}(x_0) \subset D$，故 $x_0$ 是 $D$ 的内点，$D$ 为开集。

由 $\Omega$ 连通，必有 $D = \varnothing$ 或 $D = \Omega$：若 $D = \varnothing$，则最大值 $M$ 必在 $\partial\Omega$ 上取到；若 $D = \Omega$，由连续性 $u - v \equiv M$ 于 $\overline{\Omega}$，在 $\partial\Omega$ 上同样取到 $M$。两种情形下均有 $M \le \max_{\partial\Omega}(u - v) \le 0$，故 $u \le v$ 于 $\overline{\Omega}$。$\square$

## 3. 佩龙上包络在内部永远调和（与边界几何无关）

给定有界开集 $\Omega$ 与连续边值 $\varphi \in C(\partial\Omega)$，收集所有“下方垫层”组成佩龙族：
$$S_\varphi := \{v \in C(\overline{\Omega}) : v \text{ 在 }\Omega\text{ 中次调和，且 } v \le \varphi \text{ 于 }\partial\Omega\},$$
定义佩龙上包络
$$u_\varphi(x) := \sup\{v(x) : v \in S_\varphi\}, \qquad x \in \Omega.$$
记 $m := \min_{\partial\Omega}\varphi$、$M := \max_{\partial\Omega}\varphi$。常函数 $v \equiv m$ 显然属于 $S_\varphi$（故 $S_\varphi \ne \varnothing$），且由 $S_\varphi$ 定义立知它对有限最大值 $\max(u_1, u_2)$ 与任意球内的调和提升均封闭。

**定理 4.22（佩龙解的内部调和性）**：对任意有界开集 $\Omega$ 与 $\varphi \in C(\partial\Omega)$，有 $m \le u_\varphi(x) \le M$（特别地 $u_\varphi$ 有限良定义），且 $u_\varphi$ 在 $\Omega$ 中调和（因而 $u_\varphi \in C^\infty(\Omega)$）。

**证明**：常函数 $M$ 超调和且在 $\partial\Omega$ 上满足 $v \le \varphi \le M$（$\forall v \in S_\varphi$），由次调和/超调和比较原理（引理 4.21）得 $v \le M$，故 $m \le u_\varphi \le M$。

固定 $x_0 \in \Omega$，取 $r > 0$ 使 $\overline{B_{2r}(x_0)} \subset \Omega$，下证 $u_\varphi$ 在 $B_r(x_0)$ 内调和。

**第一步：造出在 $B_r(x_0)$ 内调和、满足 $v_* \le u_\varphi$ 且 $v_*(x_0) = u_\varphi(x_0)$ 的函数 $v_*$。**

1. **取极大化序列并调和提升**：取 $v_n \in S_\varphi$ 使 $v_n(x_0) \to u_\varphi(x_0)$。为保证一致有界（防止 $v_n$ 在别处趋于 $-\infty$），改取 $\max(v_n, m) \in S_\varphi$，使 $m \le v_n \le M$。再在 $B_{2r}(x_0)$ 上作调和提升（命题 4.20）得 $\widetilde{v}_n \in S_\varphi$，由 $v_n \le \widetilde{v}_n \le u_\varphi$ 仍有 $\widetilde{v}_n(x_0) \to u_\varphi(x_0)$ 且 $m \le \widetilde{v}_n \le M$。
2. **用 Arzelà–Ascoli 抽调和极限**：对每个 $x \in \overline{B_r(x_0)}$ 均有 $B_r(x) \subset B_{2r}(x_0)$，而 $\widetilde{v}_n$ 在 $B_{2r}(x_0)$ 内调和；由调和函数的一阶导数局部估计（§4.3 定理 4.12：$|\nabla h(x)| \le \frac{C}{\rho}\|h\|_{L^\infty(B_\rho(x))}$），有
   $$|\nabla\widetilde{v}_n(x)| \le \frac{C}{r}\max(|m|, |M|) \qquad (\forall x \in \overline{B_r(x_0)}).$$
   因此 $\{\widetilde{v}_n\}$ 在紧球 $\overline{B_r(x_0)}$ 上一致有界且等度连续（一致 Lipschitz）。由 Arzelà–Ascoli 定理存在子列 $\widetilde{v}_{n_k}$ 在 $\overline{B_r(x_0)}$ 上一致收敛到 $v_*$；平均值性质在一致收敛下保持，由平均值性质的自动光滑性（§4.3 命题 4.7）知 $v_*$ 在 $B_r(x_0)$ 内调和，且 $v_* \le u_\varphi$、$v_*(x_0) = u_\varphi(x_0)$。

**第二步：证明 $v_* \equiv u_\varphi$ 于 $B_r(x_0)$。**

任取 $\overline{x} \in B_r(x_0)$，要证 $v_*(\overline{x}) = u_\varphi(\overline{x})$。思路是造一个在 $B_r(x_0)$ 内调和、满足 $v_* \le w_* \le u_\varphi$ 且 $w_*(\overline{x}) = u_\varphi(\overline{x})$ 的函数 $w_*$，再由两者在 $x_0$ 处相等与强最大值原理推出 $v_* \equiv w_*$。

为此，取 $w_n \in S_\varphi$ 使 $w_n(\overline{x}) \to u_\varphi(\overline{x})$，改取 $\max(w_n, \widetilde{v}_n) \in S_\varphi$ 并在 $B_{2r}(x_0)$ 上作调和提升得 $\widetilde{w}_n \in S_\varphi$，于是 $m \le \widetilde{v}_n \le \widetilde{w}_n \le u_\varphi \le M$ 且 $\widetilde{w}_n(\overline{x}) \to u_\varphi(\overline{x})$。对子列 $\{\widetilde{w}_{n_k}\}$ 重复第一步，抽出子子列在 $\overline{B_r(x_0)}$ 上一致收敛到调和函数 $w_*$，即得 $v_* \le w_* \le u_\varphi$ 与 $w_*(\overline{x}) = u_\varphi(\overline{x})$。

在 $x_0$ 处有 $v_*(x_0) = u_\varphi(x_0) \ge w_*(x_0) \ge v_*(x_0)$，即调和函数 $v_* - w_* \le 0$ 在内点 $x_0$ 取到最大值 $0$。由调和函数的强最大值原理（§4.3 定理 4.8）得 $v_* \equiv w_*$ 于 $B_r(x_0)$，从而 $v_*(\overline{x}) = w_*(\overline{x}) = u_\varphi(\overline{x})$。由 $\overline{x}$ 任意即证 $u_\varphi \equiv v_*$ 在 $B_r(x_0)$ 内调和。$\square$

## 4. 边界连续性：屏障函数与外部球条件

佩龙解的内部调和性（定理 4.22）对**任何**有界开集都成立，但 $u_\varphi$ 能否在边界点 $x_0 \in \partial\Omega$ 处连续达到 $\varphi(x_0)$，则取决于边界在 $x_0$ 附近的局部几何（例如在三维中从球里抠掉一个孤立点 $\{0\}$，任何有界调和函数在孤立点处可去奇异，根本无法按任意指定值在 $\{0\}$ 处连续衔接！）。

怎样强迫 $u_\varphi(y)$ 在 $y \to x_0$ 时收敛到 $\varphi(x_0)$？在 $x_0$ 附近，由 $\varphi$ 连续已有 $\varphi(x_0) - \varepsilon \le \varphi(x) \le \varphi(x_0) + \varepsilon$；只需在远离 $x_0$ 的边界上把上下界同时撑开，又不破坏 $x_0$ 处的取值。为此在 $x_0$ 处构造一个次调和的**屏障函数（barrier）** $w_{x_0} \in C(\overline{\Omega})$，满足 $w_{x_0}(x_0) = 0$ 且在 $\partial\Omega\setminus\{x_0\}$ 上严格为负：取充分大的常数 $K > 0$，则 $v := \varphi(x_0) - \varepsilon + K w_{x_0}$（次调和）与 $\widetilde{v} := \varphi(x_0) + \varepsilon - K w_{x_0}$（超调和）在 $x_0$ 处保持 $\varphi(x_0) \mp \varepsilon$，在远离 $x_0$ 的边界上满足 $v \le \varphi \le \widetilde{v}$，从而把 $u_\varphi$ 夹在两者之间；再由 $w_{x_0}(y) \to w_{x_0}(x_0) = 0$ 可以几乎把 $u_\varphi$ 控制在 $\varphi(x_0)-\varepsilon$ 和 $\varphi(x_0)+\varepsilon$ 之间。

**定理 4.23（屏障判准）**：设 $x_0 \in \partial\Omega$。若存在在 $\Omega$ 内次调和的函数 $w_{x_0} \in C(\overline{\Omega})$，满足
$$w_{x_0}(x_0) = 0, \qquad w_{x_0}(x) < 0 \quad (\forall x \in \partial\Omega \setminus \{x_0\}),$$
则对任意 $\varphi \in C(\partial\Omega)$，佩龙解满足 $\displaystyle\lim_{\Omega \ni y \to x_0} u_\varphi(y) = \varphi(x_0)$。

**证明**：简记 $w := w_{x_0}$，$M := \max_{\partial\Omega}|\varphi|$。注意 $w \le 0$ 于 $\partial\Omega$ 且 $w$ 次调和，故由次调和/超调和比较原理（引理 4.21）在 $\overline{\Omega}$ 上处处有 $w \le 0$。

任取 $\varepsilon > 0$。由 $\varphi$ 在 $x_0$ 处连续，存在 $\delta > 0$ 使得对一切满足 $|x - x_0| < \delta$ 的 $x \in \partial\Omega$ 均有 $|\varphi(x) - \varphi(x_0)| \le \varepsilon$。而在紧集 $\partial\Omega \setminus B_\delta(x_0)$ 上连续函数 $-w > 0$，故 $\min_{x\in\partial\Omega\setminus B_\delta(x_0)}(-w(x)) > 0$；于是存在足够大的常数 $K > 0$，使得
$$K(-w(x)) \ge 2M, \qquad \forall x \in \partial\Omega \setminus B_\delta(x_0).$$
构造下垫函数 $v(x) := \varphi(x_0) - \varepsilon + K w(x)$（次调和）与上盖函数 $\widetilde{v}(x) := \varphi(x_0) + \varepsilon - K w(x)$（超调和），逐块验证边界不等式：
- 在 $\partial\Omega \cap B_\delta(x_0)$ 上：利用 $w \le 0$ 与 $|\varphi(x) - \varphi(x_0)| \le \varepsilon$，有 $v(x) \le \varphi(x_0) - \varepsilon \le \varphi(x) \le \varphi(x_0) + \varepsilon \le \widetilde{v}(x)$；
- 在 $\partial\Omega \setminus B_\delta(x_0)$ 上：利用 $K w(x) \le -2M$，有 $v(x) \le M - \varepsilon - 2M < -M \le \varphi(x)$，同理 $\widetilde{v}(x) \ge -M + \varepsilon + 2M > M \ge \varphi(x)$。

于是 $v \in S_\varphi$，且由次调和/超调和比较原理（引理 4.21）对一切 $h \in S_\varphi$ 有 $h \le \widetilde{v}$，取上确界即得 $v \le u_\varphi \le \widetilde{v}$，即 $|u_\varphi(y) - \varphi(x_0)| \le \varepsilon - K w(y)$（$\forall y \in \Omega$）。因 $w(y) \to w(x_0) = 0$，在 $x_0$ 充分小的邻域内有 $|u_\varphi(y) - \varphi(x_0)| \le 2\varepsilon$；由 $\varepsilon > 0$ 任意即证 $\lim_{y\to x_0} u_\varphi(y) = \varphi(x_0)$。$\square$

**如何构造屏障函数？（外部球条件 + 基本解 $\Phi$ 一步到位）**：称区域 $\Omega$ 在边界点 $x_0 \in \partial\Omega$ 满足**外部球条件（exterior ball condition）**，如果存在落在区域外部的开球 $B_R(z_0) \subset \mathbb{R}^d \setminus \overline{\Omega}$，其闭球恰好只在 $x_0$ 一点与 $\overline{\Omega}$ 相切（即 $\overline{B_R(z_0)} \cap \overline{\Omega} = \{x_0\}$）。此时对一切 $x \in \overline{\Omega}\setminus\{x_0\}$ 均有 $|x - z_0| > R = |x_0 - z_0|$。

回忆 §4.1 的基本解 $\Phi(z)$：无论维数 $d = 1, 2$ 还是 $d \ge 3$，$\Phi$ 都是关于半径 $r = |z|$ **严格递减**且在原点外调和的函数！因此直接取
$$w_{x_0}(x) := \Phi(x - z_0) - \Phi(x_0 - z_0)$$
（$d \ge 3$ 时等价于 $|x - z_0|^{2-d} - R^{2-d}$ 乘正系数；$d = 2$ 时等价于 $-\frac{1}{2\pi}\log\frac{|x-z_0|}{R}$）：因 $z_0 \notin \overline{\Omega}$，$w_{x_0}$ 在 $\overline{\Omega}$ 的邻域内调和（当然次调和），且 $w_{x_0}(x_0) = 0$，而在 $\overline{\Omega}\setminus\{x_0\}$ 上由 $|x - z_0| > R$ 与 $\Phi$ 严格递减立得 $w_{x_0}(x) < 0$！

如果 $\Omega$ 是有界 $C^2$ 区域，紧致 $C^2$ 边界 $\partial\Omega$ 上各点的主曲率一致有界，故沿任意边界点 $x_0$ 的外法向取半径充分小的外切球即可满足外部球条件。综合内部调和性（定理 4.22）、屏障判准（定理 4.23）与有界域唯一性（§4.3 定理 4.9），立得：

**定理 4.24（一般有界 $C^2$ 区域上的拉普拉斯 Dirichlet 问题）**：设 $\Omega \subset \mathbb{R}^d$ 是具有 $C^2$ 边界的有界域。对任意 $\varphi \in C(\partial\Omega)$，存在唯一函数 $u \in C^\infty(\Omega)\cap C(\overline{\Omega})$，满足
$$-\Delta u = 0 \quad (\text{于 }\Omega), \qquad u = \varphi \quad (\text{于 }\partial\Omega).$$

---

# 4.7 一般域上的格林函数

现在回头看 §4.2 留下的构造缺口：在 §4.2 中，我们已给出区域 $\Omega$ 上格林函数 $G(x, y)$ 的唯一定义（$-\Delta_y G(x, y) = \delta_x(y)$ 于 $\Omega$，$G(x, y) = 0$ 于 $\partial\Omega$），并指出它等价于将奇点用基本解 $\Phi(y - x)$ 剥离后，写成 $G(x, y) = \Phi(y - x) - \phi^x(y)$，其中校正函数 $\phi^x$ 求解拉普拉斯 Dirichlet 问题
$$\Delta_y \phi^x(y) = 0 \quad (\text{于 }\Omega), \qquad \phi^x(y) = \Phi(y - x) \quad (\text{于 }\partial\Omega).$$
在 §4.2 中我们只能在半空间和球上靠镜像反射显式写出 $\phi^x$；有了佩龙方法给出的有界 $C^2$ 域存在唯一性（定理 4.24），一般有界 $C^2$ 区域上格林函数的存在性瞬间迎刃而解：

- **存在性与光滑性**：固定任意内点 $x \in \Omega$，因 $\operatorname{dist}(x, \partial\Omega) > 0$，边界函数 $y \mapsto \Phi(y - x)$ 在 $\partial\Omega$ 上无穷次可微（特别地属于 $C(\partial\Omega)$）。由一般有界 $C^2$ 域拉普拉斯 Dirichlet 问题的存在唯一性（定理 4.24），存在唯一的经典调和解 $\phi^x \in C^\infty(\Omega)\cap C(\overline{\Omega})$，从而 $G(x, y) := \Phi(y - x) - \phi^x(y)$ 在整个 $\Omega$ 上存在且唯一，并且对固定 $x \in \Omega$ 有 $G(x, \cdot) \in C^\infty(\Omega \setminus \{x\})$。
- **对称性与联合光滑性**：由格林函数的对称性（§4.2 定理 4.5），有 $G(x, y) = G(y, x)$（因此作为 $x$ 的函数同样满足 $-\Delta_x G(x, y) = \delta(x - y)$ 与 $G(\cdot, y)|_{\partial\Omega} = 0$），且在两变量下均有 $G \in C^\infty(\Omega^2 \setminus \{x = y\})$。
- **求解齐次 Dirichlet 泊松方程**：对问题
  $$-\Delta u = f \quad (\text{于 }\Omega), \qquad u = 0 \quad (\text{于 }\partial\Omega),$$
  格林表示公式给出
  $$u(x) = \int_\Omega G(x, y) f(y)\,dy.$$
  只要源项 $f$ 足够良好（例如 $f \in C(\Omega)\cap L^\infty(\Omega)$ 时，因 $\Phi \in L^1_{\mathrm{loc}}$ 且 $\phi^x$ 有界，右端积分良定义；若要进一步保证 $u \in C^2(\Omega)$ 为经典解，在 $d \ge 2$ 时与全空间泊松方程（§4.1）相同，需 $f$ 具额外正则性如 $C^1$ 或 Hölder 连续）。

---

# 4.8 狄利克雷原理与变分直接法

**问题与动机**：佩龙方法严重依赖最大值原理和球泊松公式，既不能直接处理一般源项 $f \in L^2(\Omega)$ 的泊松方程 $-\Delta u = f$，也难以推广到高阶方程或方程组。能否把解偏微分方程变成**极小化某个能量泛函**？

先看有限维线性代数的直接类比：若 $A$ 是对称正定矩阵，解线性方程组 $Au = f$ 等价于求二次函数 $Q(u) := \frac{1}{2}\langle Au, u\rangle - \langle f, u\rangle$ 的全局极小值点——因为梯度 $\nabla Q(u) = Au - f$，且按二次展开 $Q(u + v) = Q(u) + \langle Au - f, v\rangle + \frac{1}{2}\langle Av, v\rangle$，正定性同时保证驻点就是唯一全局极小值点。

回到泊松方程 $-\Delta u = f$（于 $\Omega$）、$u = g$（于 $\partial\Omega$）：由格林第一公式（§4.1 预备知识），零边值下的 $-\Delta$ 恰好是对称正算子（$\int_\Omega (-\Delta u)v\,dx = \int_\Omega \nabla u\cdot\nabla v\,dx$，$\int_\Omega (-\Delta v)v\,dx = \int_\Omega |\nabla v|^2\,dx \ge 0$）。把上述二次函数抄进无穷维，立刻长出**狄利克雷能量泛函（Dirichlet energy）**：
$$I[u] := \int_\Omega \left(\frac{1}{2}|\nabla u(x)|^2 - f(x)u(x)\right)dx.$$
（物理上在稳态温度、静电势或弹性薄膜模型中，第一项对应弹性/场能，第二项对应外力做功，真实平衡态使总能量最小——这提供有益背景，但数学上的全部机制完全来自上述二次泛函的凸性与一阶变分。）

## 1. 经典狄利克雷原理：等价性、唯一性，以及为何经典函数空间会失败

先澄清两个常用空间记号的区别（原讲义刻意区分）：
- $C_0^k(\Omega) := \{v \in C^k(\Omega) : \lim_{x\to\partial\Omega} v(x) = 0\}$（在边界上趋于零的 $C^k$ 函数；有界域上即 $C^k(\Omega)\cap C(\overline{\Omega})$ 中满足 $v|_{\partial\Omega} = 0$ 者）；
- $C_c^k(\Omega) := \{v \in C^k(\Omega) : \operatorname{supp} v \text{ 是 }\Omega\text{ 的紧子集}\}$（在靠近边界的一圈邻域内恒为零）。

显然 $C_c^k(\Omega) \subsetneq C_0^k(\Omega)$：例如取 $\Omega = (-1, 1)$，函数 $v(x) = 1 - x^2$ 属于 $C_0^\infty(-1, 1)$，但 $\operatorname{supp} v = [-1, 1]$ 不是 $(-1, 1)$ 的紧子集，故 $v \notin C_c^\infty(-1, 1)$。（注：原讲义举的 $|x| - 1$ 在 $x = 0$ 不可微，只属于 $C_0^0(-1, 1)$ 而不属于 $C_0^\infty(-1, 1)$。）

现在设 $\Omega$ 为有界 $C^1$ 区域，$f \in C(\Omega)\cap L^2(\Omega)$，$g \in C(\partial\Omega)$ 可延拓到 $C^2(\overline{\Omega})$（仍记为 $g$），令可容许经典函数集为
$$X_g := g + C_0^2(\Omega) = \{u \in C^2(\Omega)\cap C(\overline{\Omega}) : u = g \text{ 于 }\partial\Omega\}$$
（为保证后文分部积分边界项严格成立，假设 $u \in C^2(\overline{\Omega})$ 或使用 $v \in C_c^\infty(\Omega)$ 做变分）。考察变分问题
$$\inf_{u \in X_g} I[u].$$

**（一）极小化子若存在则必唯一（严格凸性）**：对任意 $u_1, u_2 \in X_g$，记中点 $w := \frac{u_1 + u_2}{2} \in X_g$。因线性项 $-\int fu$ 在取平均时严格抵消，由平行四边形恒等式直接算出
$$\frac{1}{2}I[u_1] + \frac{1}{2}I[u_2] - I[w] = \int_\Omega \left(\frac{1}{4}|\nabla u_1|^2 + \frac{1}{4}|\nabla u_2|^2 - \frac{1}{8}|\nabla u_1 + \nabla u_2|^2\right)dx = \frac{1}{8}\int_\Omega |\nabla u_1 - \nabla u_2|^2\,dx \ge 0.$$
等号成立当且仅当 $|\nabla(u_1 - u_2)| \equiv 0$；结合 $u_1 - u_2 = 0$ 于 $\partial\Omega$，必有 $u_1 \equiv u_2$。若 $u_1, u_2$ 均为极小化子，则 $I[w] \le \inf I \implies$ 上式取等 $\implies u_1 \equiv u_2$。$\square$

**（二）经典狄利克雷原理（极小化子 $\Longleftrightarrow$ 泊松方程解）**：在变分法中，要对无穷维空间上的泛函 $I[u]$ 求“导数”，做法与多元微积分的方向导数完全一致——任取允许的扰动方向 $v \in C_c^\infty(\Omega)$（或 $C_0^2(\Omega)$），使 $u + \varepsilon v$ 始终保持边值 $g$ 不变（即留在 $X_g$ 内），考察一元函数 $i(\varepsilon) := I[u + \varepsilon v]$。直接展开二次项并用格林第一公式（边界项因 $v|_{\partial\Omega} = 0$ 消失）：
$$I[u + \varepsilon v] = I[u] + \varepsilon\int_\Omega (\nabla u\cdot\nabla v - fv)\,dx + \frac{\varepsilon^2}{2}\int_\Omega |\nabla v|^2\,dx = I[u] + \varepsilon\int_\Omega (-\Delta u - f)v\,dx + \frac{\varepsilon^2}{2}\int_\Omega |\nabla v|^2\,dx.$$
从这一行精确二次展开可以同时读出两个方向：
1. **方程解 $\implies$ 全局极小化子**：若 $-\Delta u = f$ 于 $\Omega$，令 $\varepsilon = 1$，对任意 $w = u + v \in X_g$ 均有 $I[w] = I[u] + \frac{1}{2}\int_\Omega |\nabla v|^2\,dx \ge I[u]$（且仅在 $v \equiv 0$ 时取等，同时免费收回唯一性！）。
2. **极小化子 $\implies$ 方程解（Euler–Lagrange 方程）**：若 $u \in X_g$ 极小化 $I$，则对每个方向 $v \in C_c^\infty(\Omega)$，一元函数 $i(\varepsilon)$ 在 $\varepsilon = 0$ 取极小值，故一阶变分
   $$i'(0) = \int_\Omega (-\Delta u - f)v\,dx = 0 \qquad (\forall v \in C_c^\infty(\Omega)).$$
   由下面这条变分法基本引理，立得 Euler–Lagrange 方程 $-\Delta u = f$ 于 $\Omega$。$\square$

**引理 4.25（变分法基本引理）**：设 $\varphi \in C(\Omega)$ 满足 $\int_\Omega \varphi(x)v(x)\,dx = 0$ 对一切 $v \in C_c^\infty(\Omega)$ 成立，则 $\varphi \equiv 0$ 于 $\Omega$。

**证明**：反设某点 $x_0 \in \Omega$ 处 $\varphi(x_0) > 0$（若 $< 0$ 改看 $-\varphi$）。由连续性存在 $\varepsilon, \delta > 0$ 使 $B_\delta(x_0) \subset \Omega$ 且在 $B_\delta(x_0)$ 上恒有 $\varphi(x) \ge \varepsilon$。取非负隆起函数 $v(x) := \delta^{-d}\eta(\delta^{-1}(x - x_0)) \in C_c^\infty(B_\delta(x_0))$（其中 $|y| < 1$ 时 $\eta(y) = e^{-1/(1-|y|^2)}$，$|y| \ge 1$ 时为 $0$），则
$$\int_\Omega \varphi(x)v(x)\,dx \ge \varepsilon\int_{B_\delta(x_0)} \delta^{-d}\eta(\delta^{-1}(x - x_0))\,dx = \varepsilon\int_{B_1(0)} e^{-1/(1-|y|^2)}\,dy > 0,$$
与假设矛盾。$\square$

**（三）为什么光靠经典空间 $X_g$ 证不出存在性？（极小化子未必存在于光滑空间）**：
与有限维极值问题一样，自然思路是取极小化序列 $(u_n) \subset X_g$ 使 $I[u_n] \to \inf_{X_g} I$，试图抽收敛子列得到极小化子 $u_*$。但这条路面临两个障碍：一是 $I[u]$ 只含一阶导数，控不住 $C^2$ 甚至 $C^1$ 连续导数，极限 $u_*$ 可能掉出经典光滑空间；二是无穷维空间中有界序列未必存在强收敛子列（将在 §4.8.2 用弱收敛解决）。先看第一个障碍的典型反例：

**一维非存在反例（原讲义式 4.30）**：设 $a < b < a + 1$，考察
$$\inf\left\{\int_0^1 \bigl((u'(x))^2 - 1\bigr)^2\,dx : u \in C^1[0, 1],\ u(0) = a,\ u(1) = b\right\}.$$
被积函数非负，故下确界至少为 $0$。先考察折线函数
$$v(x) := \begin{cases} x + a, & 0 \le x < x_0 := \dfrac{b + 1 - a}{2}, \\ b + (1 - x), & x_0 \le x \le 1. \end{cases}$$
因 $a < b < a + 1$ 有 $x_0 \in (0, 1)$，容易验证 $v$ 连续且满足边值 $v(0) = a$、$v(1) = b$；除尖点 $x_0$ 外，$v'(x)$ 在 $[0, x_0)$ 上恒为 $+1$、在 $(x_0, 1]$ 上恒为 $-1$，因此把 $v$ 代入上述积分得值为 $0$。但 $v$ 在 $x_0$ 处有尖点，不属于 $C^1[0, 1]$。

为了说明在 $C^1[0, 1]$ 上下确界仍为 $0$，对充分大的 $n$（使 $[x_0 - \frac{1}{n}, x_0 + \frac{1}{n}] \subset (0, 1)$），只在尖点邻域 $(x_0 - \frac{1}{n}, x_0 + \frac{1}{n})$ 内把 $v$ 的尖角光滑磨圆为 $u_n \in C^1[0, 1]$，使其导数在邻域内从 $+1$ 连续过渡到 $-1$（保持 $|u_n'| \le 1$）、在邻域外与 $v$ 相同（仍满足 $u_n(0) = a,\ u_n(1) = b$）。此时邻域外被积函数恒为 $0$、邻域内被积函数不超过 $1$，故
$$0 \le \int_0^1 \bigl((u_n'(x))^2 - 1\bigr)^2\,dx = \int_{x_0 - 1/n}^{x_0 + 1/n} \bigl((u_n'(x))^2 - 1\bigr)^2\,dx \le \frac{2}{n} \to 0,$$
因此下确界恰为 $0$。

但**不存在任何 $C^1[0, 1]$ 极小化子**：若 $u \in C^1[0, 1]$ 使积分为 $0$，则由连续性必处处有 $u'(x) = \pm 1$；再由连续函数 $u'$ 的介值定理，$u'$ 必恒为 $+1$ 或恒为 $-1$，从而 $|u(1) - u(0)| = 1$，与 $0 < b - a < 1$ 矛盾。反过来，若允许分段 $C^1$ 函数进入定义域，折线 $v$ 本身就是极小化子（且此时不唯一，任意斜率在 $\pm 1$ 间折返的折线都使积分为 $0$）。

这一反例指明了走出困境的唯一出路：**必须先扩大导数与函数空间的概念（弱导数与 Sobolev 空间），让极小化序列的极限落在空间内部找到“弱极小化子 / 弱解”，再把“弱解是否光滑（正则性）”拆作独立问题处理。**

---

## 2. 弱导数、弱解与 Weyl 引理（§4.8.1）

回顾多重指标记号 $D^\alpha f := \partial_{x_1}^{\alpha_1}\cdots\partial_{x_d}^{\alpha_d} f$（$|\alpha| = \alpha_1 + \cdots + \alpha_d$），以及局部可积空间 $L^1_{\mathrm{loc}}(\Omega)$（在任意紧子集 $K \Subset \Omega$ 上绝对可积；例如 $x^{-1} \in L^1_{\mathrm{loc}}(0, 1)$，但不属于 $L^1_{\mathrm{loc}}(-1, 1)$）。

**定义（弱导数与弱解）**：设 $u, v \in L^1_{\mathrm{loc}}(\Omega)$。若对一切紧支集光滑测试函数 $\varphi \in C_c^\infty(\Omega)$ 均有
$$\int_\Omega v(x)\varphi(x)\,dx = (-1)^{|\alpha|}\int_\Omega u(x)D^\alpha\varphi(x)\,dx,$$
则称 $v$ 为 $u$ 的 $\alpha$ 阶**弱导数**，记作 $D^\alpha u = v$（动机：当 $u$ 光滑时，这就是分部积分，且因 $\varphi$ 在边界附近恒为零，所有边界项自动消失；由下面变分法基本引理的 $L^1_{\mathrm{loc}}$ 版本，弱导数在几乎处处意义下唯一）。

**引理 4.25 推广（变分法基本引理的 $L^1_{\mathrm{loc}}$ 版本）**：设 $f \in L^1_{\mathrm{loc}}(\Omega)$ 满足 $\int_\Omega f(x)\varphi(x)\,dx = 0$ 对一切 $\varphi \in C_c^\infty(\Omega)$ 成立，则 $f = 0$ 几乎处处成立于 $\Omega$。

*证明*：任取紧子集 $K \Subset \Omega$ 与 $0 < \varepsilon < \operatorname{dist}(K, \partial\Omega)$。对每个固定点 $x \in K$，函数 $y \mapsto \eta_\varepsilon(x - y)$ 本身属于 $C_c^\infty(\Omega)$，直接将其作为测试函数代入假设，即得磨光函数在 $K$ 上恒为零：
$$(f * \eta_\varepsilon)(x) = \int_\Omega f(y)\eta_\varepsilon(x - y)\,dy = 0, \qquad \forall x \in K.$$
由磨光核的 $L^1$ 逼近性质（前置工具 2），$f * \eta_\varepsilon \to f$ 于 $L^1(K)$（$\varepsilon \to 0^+$），于是
$$\|f\|_{L^1(K)} = \lim_{\varepsilon\to 0^+}\|f - f * \eta_\varepsilon\|_{L^1(K)} = 0,$$
故 $f = 0$ 几乎处处成立于 $K$。用可数个递增紧集 $K_n \Subset \Omega$ 穷竭 $\Omega$（可数个零测集的并仍为零测集），即证 $f = 0$ 几乎处处成立于 $\Omega$。$\square$

相应地，称 $u \in L^1_{\mathrm{loc}}(\Omega)$ 是泊松方程 $-\Delta u = f$ 的**弱解**，若对一切 $\varphi \in C_c^\infty(\Omega)$ 均有
$$\int_\Omega u(x)\Delta\varphi(x)\,dx + \int_\Omega f(x)\varphi(x)\,dx = 0$$
（当 $u \in H^1(\Omega)$ 时，由一阶弱导数定义这等价于能量形式 $\int_\Omega \nabla u\cdot\nabla\varphi\,dx = \int_\Omega f\varphi\,dx$）。

**正反例（$|x|$ 有一阶弱导数，但无二阶弱导数）**：令 $u(x) = |x| \in L^1_{\mathrm{loc}}(\mathbb{R})$。
- 一阶弱导数为阶跃函数 $u'(x) = \begin{cases} 1, & x > 0, \\ -1, & x < 0. \end{cases}$ 验证：对任意 $\varphi \in C_c^\infty(\mathbb{R})$，拆成 $(-\infty, 0)$ 与 $(0, \infty)$ 分部积分，$0$ 点处边界项 $-\varphi(0)\cdot 0 + \varphi(0)\cdot 0$ 恰抵消，得 $-\int_{\mathbb{R}} \varphi'(x)|x|\,dx = \int_0^\infty \varphi\,dx - \int_{-\infty}^0 \varphi\,dx = \int_{\mathbb{R}} \varphi(x)u'(x)\,dx$。
- **$u'$ 没有弱导数（即 $|x|$ 无二阶弱导数）**：反设存在 $v \in L^1_{\mathrm{loc}}(\mathbb{R})$ 使 $\int_{\mathbb{R}} \varphi v\,dx = -\int_{\mathbb{R}} \varphi' u'\,dx$ 对一切 $\varphi \in C_c^\infty(\mathbb{R})$ 成立。思路是用光滑截断列逼近 $\mathbf{1}_{(-\varepsilon, \varepsilon)}$，推出对任意 $\varepsilon > 0$ 都有 $\int_{-\varepsilon}^\varepsilon v\,dx = 2$，再令 $\varepsilon \to 0^+$ 与 $v \in L^1_{\mathrm{loc}}$ 矛盾。

  具体地，固定 $\varepsilon > 0$，取 $\varphi_n \in C_c^\infty(-\varepsilon, \varepsilon)$（$1/n < \varepsilon$），在 $[-\varepsilon + 1/n, \varepsilon - 1/n]$ 上取 $1$，在 $(-\varepsilon, \varepsilon)$ 外取 $0$，中间单调光滑过渡。注意在 $[-\varepsilon, -\varepsilon + 1/n]$ 上 $u' \equiv -1$、在 $[\varepsilon - 1/n, \varepsilon]$ 上 $u' \equiv +1$，代入弱导数定义得
  $$\int_{\mathbb{R}} \varphi_n v\,dx = -\int_{-\varepsilon}^{-\varepsilon+1/n} \varphi_n'(x)(-1)\,dx - \int_{\varepsilon-1/n}^{\varepsilon} \varphi_n'(x)(+1)\,dx = \bigl(\varphi_n(-\varepsilon+1/n) - 0\bigr) - \bigl(0 - \varphi_n(\varepsilon-1/n)\bigr) = 2.$$
  令 $n \to \infty$，由控制收敛定理（$|\varphi_n v| \le |v|\mathbf{1}_{(-\varepsilon, \varepsilon)} \in L^1$）得 $\int_{-\varepsilon}^\varepsilon v(x)\,dx = 2$；再令 $\varepsilon \to 0^+$，由 $|v|\mathbf{1}_{(-\varepsilon, \varepsilon)} \to 0$ 及控制收敛定理左端趋于 $0$，与 $2$ 矛盾！（直观上，阶跃函数的“导数”把总质量 $2$ 集中在原点 $0$，是 $2\delta_0$ 而非任何局部可积函数。）$\square$

把“存在性”与“正则性”拆开后，先看一个正则性的核心示范——对拉普拉斯方程，哪怕只是最弱意义下的解，也会自动光滑：

**命题 4.26（Weyl 引理）**：设 $u \in L^1_{\mathrm{loc}}(\Omega)$ 在弱意义下满足 $\Delta u = 0$ 于 $\Omega$，则存在 $u_* \in C^\infty(\Omega)$ 满足经典拉普拉斯方程 $\Delta u_* = 0$，且 $u = u_*$ 几乎处处成立于 $\Omega$（即在修改零测集后，$u$ 是光滑调和函数）。

**证明**：核心想法是用标准磨光核 $\eta_\varepsilon$ 把粗糙的 $u$ 卷积变光滑为 $u_\varepsilon := u * \eta_\varepsilon$，验证 $u_\varepsilon$ 经典调和，再取极限回传给 $u$。

任取闭球 $K = \overline{B_r(x_0)}$ 使 $\overline{B_{3r}(x_0)} \subset \Omega$，并记 $V := B_{2r}(x_0)$、$K_2 := \overline{B_{3r}(x_0)}$（三层同心球依次用于取一致收敛、容纳导数估计的半径 $r$ 球、以及容纳半径 $\varepsilon < r$ 的磨光支集）。对 $0 < \varepsilon < r$，$u_\varepsilon$ 在 $V$ 上有定义且属于 $C^\infty(V)$。对任意 $\varphi \in C_c^\infty(V)$，有 $\varphi * \eta_\varepsilon \in C_c^\infty(\Omega)$。依次套用分部积分、磨光核的卷积转移等式（前置工具 2）以及卷积与微分的交换律 $(\Delta\varphi) * \eta_\varepsilon = \Delta(\varphi * \eta_\varepsilon)$：
$$\int_V \varphi \Delta u_\varepsilon\,dx = \int_V (\Delta\varphi) u_\varepsilon\,dx = \int_\Omega (\Delta\varphi * \eta_\varepsilon) u\,dx = \int_\Omega \Delta(\varphi * \eta_\varepsilon) u\,dx = 0$$
（最后一步用到 $\Delta u = 0$ 的弱解定义）。由变分法基本引理（引理 4.25），$u_\varepsilon$ 在 $V = B_{2r}(x_0)$ 内经典调和（同理可见一般地若弱导数 $D^\alpha u$ 存在，则 $D^\alpha(u * \eta_\varepsilon) = (D^\alpha u) * \eta_\varepsilon$）。

下面在凸紧集 $K = \overline{B_r(x_0)}$ 上验证 Arzelà–Ascoli 定理的两个条件。对任意 $x \in K$ 有 $B_r(x) \subset V$，由调和函数的局部估计（§4.3 定理 4.12：$|h(x)| \le \frac{C_0}{\rho^d}\|h\|_{L^1(B_\rho(x))}$ 与 $|\nabla h(x)| \le \frac{C_1}{\rho^{d+1}}\|h\|_{L^1(B_\rho(x))}$）以及磨光核的 $L^1$ 控制 $\|u_\varepsilon\|_{L^1(V)} \le \|u\|_{L^1(K_2)}$（前置工具 2），立得
$$\sup_K |u_\varepsilon| \le \frac{C_0}{r^d}\|u\|_{L^1(K_2)}, \qquad \sup_K |\nabla u_\varepsilon| \le \frac{C_1}{r^{d+1}}\|u\|_{L^1(K_2)}.$$
由此 $\{u_\varepsilon\}$ 在 $K$ 上一致有界且等度连续（一致 Lipschitz）。由 Arzelà–Ascoli 定理存在子列 $u_{\varepsilon_n}$ 在 $K$ 上一致收敛到连续函数 $u_*$；球面平均值性质在一致收敛下保持，由平均值性质的自动光滑性（§4.3 命题 4.7）知 $u_*$ 在 $B_r(x_0)$ 内光滑调和。

另一方面，由磨光核逼近性质，$u_{\varepsilon_n} \to u$ 于 $L^1(K)$，故 $u = u_*$ 几乎处处成立于 $B_r(x_0)$。对覆盖 $\Omega$ 的可数个闭球重复此论证，即得全域光滑调和函数 $u_*$ 几乎处处等于 $u$。$\square$

---

## 3. Sobolev 空间、弱收敛与 Poincaré 不等式（§4.8.2）

现在把能量泛函 $I[u]$ 放到匹配其自然范数的完备函数空间里，并补齐提取极限所需的全部工具。

### （一）Sobolev 空间 $H^k(\Omega)$ 与零边值空间 $H_0^k(\Omega)$

对整数 $k \ge 0$，定义
$$H^k(\Omega) := \{u \in L^1_{\mathrm{loc}}(\Omega) : D^\alpha u \in L^2(\Omega),\ \forall |\alpha| \le k\}.$$
它是 Hilbert 空间，配备自然内积 $\langle u, v\rangle_{H^k} := \sum_{|\alpha|\le k}\int_\Omega D^\alpha u\, D^\alpha v\,dx$ 与范数 $\|u\|_{H^k(\Omega)} := \left(\sum_{|\alpha|\le k}\|D^\alpha u\|_{L^2(\Omega)}^2\right)^{1/2}$（由有限维范数等价性，这与原讲义所写 $\sum_{|\alpha|\le k}\|D^\alpha u\|_{L^2}$ 等价；特别地 $k = 1$ 时 $\|u\|_{H^1(\Omega)}^2 = \int_\Omega (|u|^2 + |\nabla u|^2)\,dx$）。

*为什么 $H^k(\Omega)$ 完备？* 若 $(u_n)$ 是 $H^k(\Omega)$ 中的 Cauchy 列，则对每个 $|\alpha| \le k$，$(D^\alpha u_n)$ 在完备空间 $L^2(\Omega)$ 中收敛到某个 $v_\alpha \in L^2(\Omega)$；在弱导数定义 $\int_\Omega \varphi\, D^\alpha u_n = (-1)^{|\alpha|}\int_\Omega (D^\alpha\varphi)u_n$ 中令 $n \to \infty$，立刻得到 $v_\alpha = D^\alpha v_0$，故 $v_0 \in H^k(\Omega)$ 且 $u_n \to v_0$ 于 $H^k(\Omega)$。

$H^k(\Omega)$ 中的函数只定义到几乎处处，没有直接的逐点边界值。怎样在 $H^k(\Omega)$ 中刻画“边界为零”？最干净的办法是取紧支集光滑函数在 $H^k$ 范数下的闭包：
$$H_0^k(\Omega) := \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^k(\Omega)}}.$$
显然 $H_0^k(\Omega)$ 是 $H^k(\Omega)$ 的闭子空间（并包含 $C_0^\infty(\Omega)$ 等边界为零的经典函数）。对给定的边值函数 $g \in H^1(\Omega)$（例如 $g \in C^1(\overline{\Omega})$），令容许仿射空间为
$$\widetilde{X}_g := g + H_0^1(\Omega) = \{u \in H^1(\Omega) : u - g \in H_0^1(\Omega)\},$$
以此表达弱意义下的边值条件 $u|_{\partial\Omega} = g$。当 $f \in L^2(\Omega)$ 时，由 Cauchy–Schwarz 不等式 $\left|\int_\Omega fu\,dx\right| \le \|f\|_{L^2}\|u\|_{L^2}$，能量泛函 $I[u] = \int_\Omega(\frac{1}{2}|\nabla u|^2 - fu)\,dx$ 在整个 $\widetilde{X}_g$ 上良定义且有限。

### （二）无穷维为何失去紧性，以及为何转向弱收敛

在有限维 $\mathbb{R}^d$ 中，有界集必序列预紧（Bolzano–Weierstrass 定理），所以只要证明极小化序列有界就能抽出收敛子列。在无穷维 Hilbert 空间中，**有界不再推出范数收敛子列**！

**经典反例**：在 $L^2(0, 2\pi) = H^0(0, 2\pi)$ 中取标准正交列 $f_n(x) := \frac{1}{\sqrt{\pi}}\sin(nx)$。一方面 $\|f_n\|_{L^2} = 1$ 一致有界；另一方面，对任意 $n \ne m$ 由正交性有
$$\|f_n - f_m\|_{L^2}^2 = \int_0^{2\pi} (f_n^2 - 2f_n f_m + f_m^2)\,dx = 2,$$
故没有任何子列是 Cauchy 列，根本不存在强收敛子列！

**如何破局？（直观与定义）**：为什么 $\frac{1}{\sqrt{\pi}}\sin(nx)$ 不能强收敛？因为随着 $n \to \infty$，它越振荡越剧烈，振幅能量始终保持为 $1$；但只要拿它去和**任何一个固定的测试函数** $v \in L^2(0, 2\pi)$ 做内积平均，正负波瓣互相抵消，由 Riemann–Lebesgue 引理必有 $\int_0^{2\pi} v(x)\sin(nx)\,dx \to 0$！也就是说，放宽“收敛”的要求——不再要求范数差 $\|u_n - u\| \to 0$，只要求在任意固定测试函数上的内积平均收敛——就重新找回了紧性。

**定义（$H^k(\Omega)$ 中的弱收敛）**：称序列 $(u_n) \subset H^k(\Omega)$ **弱收敛**到 $u \in H^k(\Omega)$，记作 $u_n \rightharpoonup u$，如果对一切 $|\alpha| \le k$ 与一切 $v \in L^2(\Omega)$，均有
$$\lim_{n\to\infty}\int_\Omega v(x)D^\alpha u_n(x)\,dx = \int_\Omega v(x)D^\alpha u(x)\,dx.$$
（注：当 $(u_n)$ 在 $H^k(\Omega)$ 中范数有界时，因 $C_c^\infty(\Omega)$ 在 $L^2(\Omega)$ 中稠密，只需对所有 $\varphi \in C_c^\infty(\Omega)$ 验证上式即与对所有 $v \in L^2(\Omega)$ 验证等价。）

**定理 4.27 / 命题 4.29（Hilbert 空间的弱序列紧性，作为泛函分析干净黑盒引用）**：$H^k(\Omega)$ 中的子集关于弱收敛是序列预紧的，当且仅当它关于 $\|\cdot\|_{H^k(\Omega)}$ 范数有界。特别地（$k = 1$，原讲义命题 4.29）：若 $(u_n) \subset H^1(\Omega)$ 满足 $\int_\Omega (|u_n|^2 + |\nabla u_n|^2)\,dx \le M$（$\forall n \ge 1$），则存在 $u_* \in H^1(\Omega)$ 与子列 $(u_{n_k})$ 使得 $u_{n_k} \rightharpoonup u_*$ 于 $H^1(\Omega)$。

### （三）$H_0^1(\Omega)$ 上的 Poincaré 不等式

能量泛函 $I[u]$ 的主项只控制 $\|\nabla u\|_{L^2}$ 而不直接控制 $\|u\|_{L^2}$；要把梯度界转化成完整的 $H^1$ 范数界，还需要把 §4.4 的经典 Poincaré 不等式延拓到整个 $H_0^1(\Omega)$：

**定理 4.28（Poincaré 不等式）**：设 $\Omega \subset \mathbb{R}^d$ 为有界开集，则存在仅依赖 $\Omega$ 直径的常数 $K > 0$（若平移旋转后 $\Omega \subset [0, L]\times\mathbb{R}^{d-1}$，可取 $K = L^2$），使得对一切 $u \in H_0^1(\Omega)$ 均有
$$\int_\Omega |u(x)|^2\,dx \le K\int_\Omega |\nabla u(x)|^2\,dx.$$

**证明**：先对任意 $u \in C_c^\infty(\Omega)$ 证明。将 $u$ 在 $\Omega$ 外零延拓到整个 $\mathbb{R}^d$，平移使 $\Omega \subset [0, L]\times\mathbb{R}^{d-1}$。对任意 $x = (x_1, \widetilde{x}) \in [0, L]\times\mathbb{R}^{d-1}$，因 $u(0, \widetilde{x}) = 0$，由微积分基本定理与 Cauchy–Schwarz 不等式：
$$|u(x_1, \widetilde{x})|^2 = \left|\int_0^{x_1} \partial_{x_1} u(s, \widetilde{x})\,ds\right|^2 \le x_1\int_0^{x_1} |\partial_{x_1} u(s, \widetilde{x})|^2\,ds \le L\int_0^L |\nabla u(s, \widetilde{x})|^2\,ds.$$
先对 $x_1 \in (0, L)$ 积分（区间长度再乘出一个因子 $L$，故总常数为 $K = L^2$，修正原讲义 $K = \sqrt{L}$ 的笔误），再对 $\widetilde{x} \in \mathbb{R}^{d-1}$ 积分，得 $\|u\|_{L^2(\Omega)}^2 \le L^2\|\nabla u\|_{L^2(\Omega)}^2$。

对一般的 $u \in H_0^1(\Omega)$，由 $H_0^1(\Omega)$ 定义取 $u_n \in C_c^\infty(\Omega)$ 使 $u_n \to u$ 于 $H^1(\Omega)$，在 $\|u_n\|_{L^2}^2 \le L^2\|\nabla u_n\|_{L^2}^2$ 两边令 $n \to \infty$ 即证。$\square$

---

## 4. 弱下半连续性与 Dirichlet 问题弱解的存在性（§4.8.3）

拿到了弱收敛子列 $u_{n_k} \rightharpoonup u_*$ 之后，马上遇到最后一个关键问题：前面 $\frac{1}{\sqrt{\pi}}\sin(nx) \rightharpoonup 0$ 的例子说明，**能量泛函关于弱收敛并不连续**（高频振荡在弱极限里消失，导致 $\|0\|_{L^2}^2 = 0 < 1 = \lim \|f_n\|_{L^2}^2$）！

但仔细看这个不等号的方向——**能量在弱极限里只会往下掉，绝不会往上跳！** 而我们正在找的是**极小值**，能量往下掉非但不是坏事，反而是求极小值恰好需要的性质（只要 $I[u_*] \le \liminf I[u_{n_k}] = \inf I$，结合 $I[u_*] \ge \inf I$ 就立刻锁死 $I[u_*] = \inf I$）！

**命题 4.30（能量泛函的弱下半连续性）**：设 $f \in L^2(\Omega)$。若 $u_m \rightharpoonup u$ 于 $H^1(\Omega)$，则
$$\liminf_{m\to\infty} I[u_m] \ge I[u].$$

**证明**：线性项 $-\int_\Omega f u_m\,dx \to -\int_\Omega fu\,dx$ 直接由弱收敛定义（$f \in L^2(\Omega)$）得到连续性。对二次梯度项，作完全平方展开并丢掉非负的“振荡能量” $|\nabla u_m - \nabla u|^2 \ge 0$：
$$\int_\Omega \bigl(|\nabla u_m|^2 - |\nabla u|^2\bigr)\,dx = \int_\Omega |\nabla u_m - \nabla u|^2\,dx + 2\int_\Omega \nabla u\cdot(\nabla u_m - \nabla u)\,dx \ge 2\int_\Omega \nabla u\cdot(\nabla u_m - \nabla u)\,dx.$$
因为 $\nabla u \in L^2(\Omega; \mathbb{R}^d)$ 且 $\nabla u_m \rightharpoonup \nabla u$ 于 $L^2$，右端极限为 $0$，故 $\liminf_{m\to\infty}\int_\Omega |\nabla u_m|^2\,dx \ge \int_\Omega |\nabla u|^2\,dx$。合并两项即证。$\square$

至此，变分直接法的全部齿轮咬合完毕，三步走通存在性定理：

**命题 4.31（Dirichlet 问题弱极小化子与弱解的存在唯一性）**：设 $\Omega \subset \mathbb{R}^d$ 为有界开集，$f \in L^2(\Omega)$，$g \in H^1(\Omega)$。则能量泛函 $I[\cdot]$ 在 $\widetilde{X}_g = g + H_0^1(\Omega)$ 上存在唯一的极小化子 $u_*$，并且 $u_*$ 是泊松方程 $-\Delta u = f$ 的弱解（满足 $\int_\Omega \nabla u_*\cdot\nabla\varphi\,dx = \int_\Omega f\varphi\,dx$ 对一切 $\varphi \in H_0^1(\Omega)$ 成立）。

**证明**：分三步完成（变分直接法标准框架：强制性得有界 $\to$ 弱紧性与弱闭性提极限 $\to$ 弱下半连续锁极小值）：

1. **强制性估计（同时证明下确界有限与极小化序列有界）**：取极小化序列 $(u_n) \subset \widetilde{X}_g$ 使 $I[u_n] \to \inf_{\widetilde{X}_g} I$（去掉前有限项后不妨设 $I[u_n] \le I[u_1] + 1 =: M$）。因 $u_n$ 边值非零不能直接套用 Poincaré 不等式，令 $v_n := u_n - u_1 \in H_0^1(\Omega)$。展开 $I[u_1 + v_n]$，对两个交叉项用带参数 Cauchy–Young 不等式（$ab \le \frac{1}{2\varepsilon}a^2 + \frac{\varepsilon}{2}b^2$），再对 $\|v_n\|_{L^2}^2$ 套用 Poincaré 不等式（定理 4.28，常数 $K$）：
   $$\begin{aligned}
   I[u_n] &= \int_\Omega \left(\frac{1}{2}|\nabla u_1 + \nabla v_n|^2 - f(u_1 + v_n)\right)dx \\
   &\ge \frac{1}{2}\int_\Omega (|\nabla u_1|^2 + |\nabla v_n|^2)\,dx - \int_\Omega |\nabla u_1||\nabla v_n|\,dx - \int_\Omega f u_1\,dx - \int_\Omega |f||v_n|\,dx \\
   &\ge \frac{1}{2}\int_\Omega |\nabla v_n|^2\,dx - \frac{\varepsilon}{2}\int_\Omega |\nabla v_n|^2\,dx - \frac{\varepsilon}{2}\int_\Omega |v_n|^2\,dx - C_\varepsilon \\
   &\ge \left(\frac{1}{2} - \frac{\varepsilon(1 + K)}{2}\right)\int_\Omega |\nabla v_n|^2\,dx - C_\varepsilon,
   \end{aligned}$$
   其中 $C_\varepsilon := \frac{1}{2\varepsilon}\|\nabla u_1\|_{L^2}^2 + \frac{1}{2\varepsilon}\|f\|_{L^2}^2 + \|f\|_{L^2}\|u_1\|_{L^2}$ 与 $n$ 无关。选取充分小的 $\varepsilon > 0$ 使 $c_0 := \frac{1}{2} - \frac{\varepsilon(1+K)}{2} > 0$，即得强制性下界
   $$I[u_n] \ge c_0\int_\Omega |\nabla v_n|^2\,dx - C_\varepsilon.$$
   这一方面说明 $I$ 在 $\widetilde{X}_g$ 上有下界（$\inf_{\widetilde{X}_g} I \ge -C_\varepsilon > -\infty$），另一方面由 $I[u_n] \le M$ 推出 $\|\nabla v_n\|_{L^2}$ 一致有界；再由 Poincaré 不等式得 $\|v_n\|_{H^1(\Omega)}^2 = \|v_n\|_{L^2}^2 + \|\nabla v_n\|_{L^2}^2 \le (K + 1)\|\nabla v_n\|_{L^2}^2$，故 $\|v_n\|_{H^1(\Omega)}$ 一致有界。

2. **提取仍在 $\widetilde{X}_g$ 中的弱极限**：由 $H^1(\Omega)$ 的弱序列紧性（命题 4.29），存在 $v_* \in H^1(\Omega)$ 与子列 $(v_{n_k})$ 使 $v_{n_k} \rightharpoonup v_*$ 于 $H^1(\Omega)$。因为 $H_0^1(\Omega)$ 是 $H^1(\Omega)$ 的闭子空间，由 Hilbert 空间闭子空间的弱闭性（前置工具 4）知它在弱收敛下封闭，故 **$v_* \in H_0^1(\Omega)$**。令 $u_* := u_1 + v_*$，则 $u_* \in g + H_0^1(\Omega) = \widetilde{X}_g$ 且 $u_{n_k} \rightharpoonup u_*$ 于 $H^1(\Omega)$。

3. **锁定极小化子、唯一性与弱解**：由弱下半连续性（命题 4.30），
   $$\inf_{\widetilde{X}_g} I \le I[u_*] \le \liminf_{k\to\infty} I[u_{n_k}] = \inf_{\widetilde{X}_g} I,$$
   故 $I[u_*] = \inf_{\widetilde{X}_g} I$（极小化子存在）。唯一性由与经典情形完全相同的中点严格凸性恒等式（结合 Poincaré 不等式定理 4.28 推出 $u_1 - u_2 \in H_0^1(\Omega)$ 且 $\nabla(u_1 - u_2) = 0 \implies u_1 = u_2$）立即给出。最后，对任意 $\varphi \in H_0^1(\Omega)$ 考察 $i(\varepsilon) = I[u_* + \varepsilon\varphi]$，由 $i'(0) = 0$ 立得弱解方程 $\int_\Omega \nabla u_*\cdot\nabla\varphi\,dx = \int_\Omega f\varphi\,dx$。$\square$

*(注：若 $f = 0$，则此弱解 $u_*$ 由 Weyl 引理命题 4.26 自动属于 $C^\infty(\Omega)$ 为经典调和函数；对一般 $f$，弱解的内部与边界正则性属于椭圆正则性理论的范畴。)*

---

## 5. 自由边界条件：Neumann 问题（§4.8.4）

最后考察诺伊曼（Neumann）边值问题：
$$-\Delta u = f \quad (\text{于 }\Omega), \qquad \frac{\partial u}{\partial\nu} = 0 \quad (\text{于 }\partial\Omega).$$

**命题 4.32（相容性条件）**：上述 Neumann 问题存在经典解 $u \in C^2(\Omega)\cap C^1(\overline{\Omega})$ 的必要条件是 $\displaystyle\int_\Omega f(x)\,dx = 0$。

**证明**：套用格林第一公式的 $v \equiv 1$ 特例（§4.1 预备知识）：$\int_\Omega f\,dx = \int_\Omega (-\Delta u)\,dx = -\int_{\partial\Omega}\frac{\partial u}{\partial\nu}\,dS = 0$。$\square$
（物理辅助直观：边界零通量意味着没有热量/物质进出边界，要维持稳态，区域内部的总源与总汇必须恰好抵消。）

**为什么 Neumann 条件被称为“自由边界条件（自然边界条件）”？**
设 $\int_\Omega f\,dx = 0$，则泛函 $I[u] = \int_\Omega(\frac{1}{2}|\nabla u|^2 - fu)\,dx$ 对加常数完全不变：$I[u + C] = I[u]$（$\forall C \in \mathbb{R}$）。现在**彻底放开边界限制**，在没有任何边界条件约束的空间上极小化同一个泛函 $I[u]$：

**命题 4.33（自由边界变分原理）**：设 $\Omega$ 为有界 $C^1$ 区域，$f \in C(\overline{\Omega})$ 满足 $\int_\Omega f\,dx = 0$。函数 $u \in C^2(\Omega)\cap C^1(\overline{\Omega})$ 在该空间中极小化 $I[\cdot]$，当且仅当它满足 $-\Delta u = f$（于 $\Omega$）且 $\frac{\partial u}{\partial\nu} = 0$（于 $\partial\Omega$）。

**证明**：对任意 $\varphi \in C^2(\Omega)\cap C^1(\overline{\Omega})$，由二次展开与格林第一公式（注意此处 $\varphi|_{\partial\Omega}$ **未必为零**，必须保留边界积分！）：
$$I[u + \varepsilon\varphi] = I[u] + \varepsilon\left(\int_\Omega (-\Delta u - f)\varphi\,dx + \int_{\partial\Omega} \frac{\partial u}{\partial\nu}\varphi\,dS\right) + \frac{\varepsilon^2}{2}\int_\Omega |\nabla\varphi|^2\,dx.$$
- **充分性（方程 $\implies$ 极小化子）**：若 $-\Delta u = f$ 于 $\Omega$ 且 $\frac{\partial u}{\partial\nu} = 0$ 于 $\partial\Omega$，取 $\varepsilon = 1$ 立得 $I[u + \varphi] = I[u] + \frac{1}{2}\int_\Omega |\nabla\varphi|^2\,dx \ge I[u]$。
- **必要性（极小化子 $\implies$ 方程与边界条件，两阶段测试法）**：若 $u$ 极小化 $I$，则对一切 $\varphi \in C^\infty(\overline{\Omega})$ 均有 $i'(0) = 0$，即
  $$\int_\Omega (-\Delta u - f)\varphi\,dx + \int_{\partial\Omega} \frac{\partial u}{\partial\nu}\varphi\,dS = 0.$$
  第一阶段，先只取 $\varphi \in C_c^\infty(\Omega)$，此时边界积分为 $0$，由变分法基本引理（引理 4.25）立得 $-\Delta u = f$ 于 $\Omega$。

  第二阶段，将 $-\Delta u - f \equiv 0$ 代回上式，现令 $\varphi \in C^\infty(\overline{\Omega})$ 任意变动，剩下的边界积分恒为零：$\int_{\partial\Omega} \frac{\partial u}{\partial\nu}\varphi\,dS = 0$。与变分法基本引理（引理 4.25）同理（若 $\frac{\partial u}{\partial\nu}$ 在某边界点 $> 0$，取支集落在该点正值邻域内的非负光滑函数 $\varphi \in C^\infty(\overline{\Omega})$ 即得矛盾），推出 $\frac{\partial u}{\partial\nu} = 0$ 于 $\partial\Omega$。$\square$

这就揭示了“自由边界条件”的本质：我们在变分空间里完全不强加 $\frac{\partial u}{\partial\nu} = 0$，而是靠允许边界值自由变分，迫使零法向导数从一阶变分里自动长出来。

**怎么克服标准 Poincaré 不等式的失效？**
为了在 $H^1(\Omega)$ 上用变分直接法证明极小化子存在，我们遇到一个新障碍：因为没有零边值条件，给 $u$ 加上任意大常数 $C$ 时 $\nabla u$ 不变而 $\|u\|_{L^2}$ 任意大，零边值 Poincaré 不等式（定理 4.28）中的 $\int |u|^2 \le K\int |\nabla u|^2$ 不再成立！

破解办法恰好利用了刚才的常数不变性 $I[u + C] = I[u]$：既然加上常数不改变泛函值，我们完全可以把极小化序列都归一化成**平均值为零**（即减去均值 $\overline{u} := \frac{1}{|\Omega|}\int_\Omega u\,dx$），只需用梯度控制“函数偏离其平均值的程度”！

**命题 4.34（Poincaré–Wirtinger 不等式）**：设 $\Omega \subset \mathbb{R}^d$ 为**连通**的有界 $C^1$（或凸）区域，记 $\overline{u} := \frac{1}{|\Omega|}\int_\Omega u\,dx$。则存在仅依赖 $\Omega$ 的常数 $K = K(\Omega) > 0$，使得对一切 $u \in H^1(\Omega)$ 均有
$$\int_\Omega |u(x) - \overline{u}|^2\,dx \le K\int_\Omega |\nabla u(x)|^2\,dx.$$
（注：**连通性不可或缺**——若 $\Omega = \Omega_1 \sqcup \Omega_2$ 由两个不连通部分组成，取分片常数函数使 $\overline{u} = 0$ 且 $u \not\equiv 0$，则右端为 $0$ 而左端为正。）

**一维核心证明（$\Omega = (a, b)$）**：一维下 $H^1(a, b)$ 中的函数（修改零测集后）绝对连续且 $u' \in L^2(a, b)$。由连续函数的介值定理（平均数必介于最大最小值之间），存在 $x_0 \in (a, b)$ 使得 $u(x_0) = \overline{u}$。对任意 $x \in (a, b)$，由微积分基本定理与 Cauchy–Schwarz 不等式：
$$|u(x) - \overline{u}|^2 = |u(x) - u(x_0)|^2 = \left|\int_{x_0}^x u'(s)\,ds\right|^2 \le |x - x_0|\int_a^b |u'(s)|^2\,ds \le (b - a)\int_a^b |u'(s)|^2\,ds.$$
两边对 $x \in (a, b)$ 积分，直接得到 $\int_a^b |u(x) - \overline{u}|^2\,dx \le (b - a)^2\int_a^b |u'(s)|^2\,ds$，即 $K = (b - a)^2$。$\square$
（注：高维一般连通有界 $C^1$ 区域上的严格证明依赖 $H^1(\Omega) \hookrightarrow L^2(\Omega)$ 的 Rellich–Kondrachov 紧嵌入与反证法，参见 Evans §5.8.1 定理 1。）

**命题 4.35（Neumann 问题弱极小化子的存在性）**：设 $\Omega \subset \mathbb{R}^d$ 为满足 Poincaré–Wirtinger 不等式（命题 4.34）的连通有界区域，$f \in L^2(\Omega)$ 满足相容性条件 $\int_\Omega f\,dx = 0$。则存在 $u_* \in H^1(\Omega)$ 使
$$I[u_*] = \inf_{u \in H^1(\Omega)} I[u],$$
且 $u_*$ 在相差一个加性常数的意义下唯一，并满足弱 Neumann 方程 $\int_\Omega \nabla u_*\cdot\nabla\varphi\,dx = \int_\Omega f\varphi\,dx$（$\forall \varphi \in H^1(\Omega)$）。

**证明**：取极小化序列 $(u_n) \subset H^1(\Omega)$ 使 $I[u_n] \to \inf_{H^1(\Omega)} I$（设 $I[u_n] \le M$）。因 $\int_\Omega f\,dx = 0$，用 $u_n - \overline{u}_n$ 替换 $u_n$ 不改变 $I[u_n]$ 的值，故不妨设每个 $u_n$ 均满足 $\overline{u}_n = 0$。由 Poincaré–Wirtinger 不等式（命题 4.34）有 $\|u_n\|_{L^2}^2 \le K\|\nabla u_n\|_{L^2}^2$，再套 Cauchy–Young 不等式得强制性估计：
$$I[u_n] = \frac{1}{2}\|\nabla u_n\|_{L^2}^2 - \int_\Omega f u_n\,dx \ge \frac{1}{2}\|\nabla u_n\|_{L^2}^2 - \frac{1}{2\varepsilon}\|f\|_{L^2}^2 - \frac{\varepsilon}{2}\|u_n\|_{L^2}^2 \ge \left(\frac{1}{2} - \frac{\varepsilon K}{2}\right)\|\nabla u_n\|_{L^2}^2 - \frac{1}{2\varepsilon}\|f\|_{L^2}^2.$$
取 $\varepsilon = \frac{1}{2K}$ 得 $I[u_n] \ge \frac{1}{4}\|\nabla u_n\|_{L^2}^2 - K\|f\|_{L^2}^2$，故 $\|\nabla u_n\|_{L^2}$ 一致有界，再由 $\|u_n\|_{H^1(\Omega)}^2 = \|u_n\|_{L^2}^2 + \|\nabla u_n\|_{L^2}^2 \le (K + 1)\|\nabla u_n\|_{L^2}^2$ 即知 $\|u_n\|_{H^1(\Omega)}$ 一致有界。

余下步骤与 Dirichlet 情形（命题 4.31）完全相同：由 $H^1(\Omega)$ 的弱序列紧性（命题 4.29）抽出弱收敛子列 $u_{n_k} \rightharpoonup u_* \in H^1(\Omega)$，由弱下半连续性（命题 4.30）立得 $I[u_*] = \inf_{H^1(\Omega)} I$；对任意 $\varphi \in H^1(\Omega)$ 取一阶变分 $i'(0) = 0$ 得弱 Neumann 方程；若有两个极小化子，由中点严格凸性恒等式得 $\nabla(u_1 - u_2) = 0$，结合 $\Omega$ 连通与 Poincaré–Wirtinger 不等式（命题 4.34）知 $u_1 - u_2$ 为常数。$\square$

---

## 全章回顾：§4.1–4.8 逻辑脉络总图

第四章围绕拉普拉斯与泊松方程，按“显式公式 $\to$ 内部刚性 $\to$ 先验稳定性 $\to$ 一般域存在性”推进：
1. **§4.1–4.2（对称区域上的显式解）**：用平移/旋转不变性求出基本解 $\Phi$ 与全空间卷积解 $\Phi * f$；用格林第二公式自然引出格林函数 $G = \Phi - \phi^x$，并用反射/反演在半空间与球上给出泊松公式。
2. **§4.3（脱离显式解的内部刚性）**：平均值性质一步导出自动光滑性、强/弱最大值原理、导数局部估计（进而实解析性、Liouville 定理）与 Harnack 不等式。
3. **§4.4–4.5（含零阶项的稳定性）**：能量法 + Poincaré 得 $L^2$ 稳定性；弱最大值原理 + 屏障函数得 $L^\infty$ 稳定性。
4. **§4.6–4.7（最大值原理路线的存在性）**：佩龙方法用球比较次调和函数 + 调和提升 + 屏障函数（外部球条件下直接由 $\Phi(x - z_0) - \Phi(x_0 - z_0)$ 给出），攻克一般有界 $C^2$ 区域上拉普拉斯方程与格林函数的存在性。
5. **§4.8（能量变分路线的存在性）**：通过弱导数、Sobolev 空间 $H^1$、弱紧性与弱下半连续性，把 Dirichlet 问题与自由边界 Neumann 问题统一纳入“强制性 $\to$ 弱极限 $\to$ 弱下半连续”的变分直接法框架。
