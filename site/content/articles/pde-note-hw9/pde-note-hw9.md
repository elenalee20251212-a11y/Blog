---
title: PDE HW9 解答
date: 2026-12-30
tags:
category: mathematics/analysis-topology/pde-note
order: 28
---

# HW9 解答

题目见 [hw9.pdf](</D:/Vibe Coding/Book/books/Li Liying - Honor PDE (Course Notes & Homework)/hw9.pdf>)，“讲义”指 [PDE-note.pdf](</D:/Vibe Coding/Book/books/Li Liying - Honor PDE (Course Notes & Homework)/PDE-note.pdf>)（对应第七章 §7.1–7.5 哈密顿–雅可比方程、勒让德变换、Hopf–Lax 公式与守恒律，以及第二章 §2.4 Burgers 方程）。

**预设读者基础与阅读说明**：本文假设读者熟悉微积分（凸函数基本定义、分部积分、散度定理）与线性代数（对称正定矩阵与逆矩阵），**不预设读者已学过讲义第七章**。下文先把勒让德变换与次微分对偶、Hopf–Lax 变分公式、一维守恒律的 Rankine–Hugoniot 与熵条件、以及用 Hopf–Lax 求解 Burgers 方程四套核心工具从零封装并给出严格推导，使每道题的步骤都自然而透明。

---

## 核心前置与一般工具封装

### 工具 1：勒让德变换（凸对偶）、次微分与双对偶定理（对应讲义 §7.3，第 1、2 题）

**定义（勒让德变换 / 凸对偶，唯一定义）**：对凸函数 $H: \mathbb{R}^n \to \mathbb{R}$，定义其**勒让德变换（Legendre transform）**为
$$L(q) := H^*(q) := \sup_{p \in \mathbb{R}^n} \{p\cdot q - H(p)\}, \qquad q \in \mathbb{R}^n.$$
若 $H$ 还满足**超线性增长** $\lim_{|p|\to\infty}\frac{H(p)}{|p|} = +\infty$，则对任意固定的 $q \in \mathbb{R}^n$，当 $|p| \to \infty$ 时 $p\cdot q - H(p) \le |p|\bigl(|q| - \frac{H(p)}{|p|}\bigr) \to -\infty$，故上确界在有限区域内达到，$L(q)$ 处处取有限实值（且同样是凸函数并具超线性增长）。若未假定超线性增长，$L(q)$ 允许取值 $+\infty$（例如常函数 $H \equiv 0$ 时，$L(0) = 0$ 而 $q \ne 0$ 时 $L(q) = +\infty$）。

**几何直观（下方支撑超平面的截距）**：固定斜率向量 $q \in \mathbb{R}^n$，考察一族斜率为 $q$ 的仿射函数 $p \mapsto p\cdot q - c$。该仿射函数整个落在 $H$ 的图像下方，等价于对一切 $p$ 均有 $p\cdot q - c \le H(p)$，即 $c \ge p\cdot q - H(p)$。不断减小 $c$ 把这张超平面往上顶，直到顶住 $H$ 的图像为止，所能达到的最小 $c$ 恰好就是
$$H^*(q) = \sup_{p \in \mathbb{R}^n}\{p\cdot q - H(p)\}.$$
换句话说：**$H^*(q)$ 是斜率为 $q$ 的最高下方支撑超平面在原点处的负截距**；而这张超平面恰好在点 $p$ 处与 $H$ 相切，正好对应 $p\cdot q - H(p) = H^*(q)$！

由此直接对应出三条核心严格性质：

1. **Fenchel–Young 不等式**（由 $\sup$ 定义立得）：对一切 $p, q \in \mathbb{R}^n$，有
   $$H(p) + L(q) \ge p\cdot q.$$
2. **次微分（subdifferential）**：称 $q \in \partial H(p)$，若斜率为 $q$ 且过点 $(p, H(p))$ 的超平面整个落在 $H$ 下方：
   $$H(r) \ge H(p) + q\cdot(r - p), \qquad \forall r \in \mathbb{R}^n.$$
   当 $H$ 在 $p$ 处可微时，$\partial H(p) = \{\nabla H(p)\}$ 只含唯一梯度；在折点处则包含全部下方支撑斜率（一维情形即左右导数之间的闭区间 $[H'_-(p), H'_+(p)]$）。
3. **一维有限凸函数的支撑存在性与 Fenchel–Moreau 双对偶定理（$L^* = H^{**} = H$，无需超线性假设）**：设 $H: \mathbb{R} \to \mathbb{R}$ 为任意有限凸函数，$L = H^*$。
   - *每点必有次梯度*：由凸函数的弦斜率单调性，对任意 $r_1 < p < r_2$ 有 $\frac{H(p) - H(r_1)}{p - r_1} \le \frac{H(r_2) - H(p)}{r_2 - p}$。因此左导数 $H'_-(p) := \sup_{r_1 < p}\frac{H(p) - H(r_1)}{p - r_1}$ 与右导数 $H'_+(p) := \inf_{r_2 > p}\frac{H(r_2) - H(p)}{r_2 - p}$ 均为有限实数且 $H'_-(p) \le H'_+(p)$。任取 $a \in [H'_-(p), H'_+(p)]$，立得 $H(r) \ge H(p) + a(r - p)$（$\forall r \in \mathbb{R}$），即 $a \in \partial H(p)$。
   - *双对偶 $L^*(p) = H(p)$*：一方面，由 Fenchel–Young 不等式，对一切 $q \in \mathbb{R}$ 有 $pq - L(q) \le H(p)$，取上确界得 $L^*(p) = \sup_{q\in\mathbb{R}}\{pq - L(q)\} \le H(p)$。另一方面，取上述支撑斜率 $a \in \partial H(p)$，将 $H(r) \ge H(p) + a(r - p)$ 移项得 $ar - H(r) \le ap - H(p)$（$\forall r \in \mathbb{R}$），对 $r$ 取上确界得 $L(a) \le ap - H(p) < \infty$，从而 $L^*(p) \ge ap - L(a) \ge H(p)$。合并即证 $L^*(p) = H(p)$ 对一切 $p \in \mathbb{R}$ 成立。$\square$

---

### 工具 2：Hamilton–Jacobi 方程与 Hopf–Lax 公式（对应讲义 §7.4，第 3、5 题）

考虑一维自治 Hamilton–Jacobi 初值问题：
$$\begin{cases}
u_t + H(\partial_x u) = 0, & (t, x) \in (0, \infty) \times \mathbb{R}, \\
u(0, x) = g(x), & x \in \mathbb{R},
\end{cases}$$
其中 $H: \mathbb{R} \to \mathbb{R}$ 凸且具有超线性增长，$L := H^*$ 为其勒让德变换。

**Hopf–Lax 公式**：若初值 $g$ 至多线性增长，上述问题的（黏性 / 变分）解由下式给出：
$$u(t, x) = \min_{y \in \mathbb{R}} \left\{t L\!\left(\frac{x - y}{t}\right) + g(y)\right\} \qquad (t > 0,\ x \in \mathbb{R}).$$

**为何变分公式会坍缩成这个有限维极小值（3 行核心推导）**？从拉格朗日力学出发，解的变分表示为对所有终点 $\gamma(t) = x$ 的 Lipschitz 路径 $\gamma: [0, t] \to \mathbb{R}$ 极小化作用量加初始代价 $\int_0^t L(\dot\gamma(s))\,ds + g(\gamma(0))$。固定起点 $y = \gamma(0)$ 后，由 $L$ 的凸性与 Jensen 不等式，
$$\frac{1}{t}\int_0^t L(\dot\gamma(s))\,ds \ge L\!\left(\frac{1}{t}\int_0^t \dot\gamma(s)\,ds\right) = L\!\left(\frac{x - y}{t}\right),$$
且等号恰好在连接 $(0, y)$ 与 $(t, x)$ 的匀速直线 $\gamma_0(s) = y + \frac{s}{t}(x - y)$ 上取到！因此最优路径必为直线，无穷维路径极小化直接退化为对起点 $y \in \mathbb{R}$ 的一维极小化，这就是 Hopf–Lax 公式。

---

### 工具 3：一维守恒律、弱解、Rankine–Hugoniot 条件与 Lax 熵条件（对应讲义 §7.5 & §2.4，第 4、5 题）

考虑一维标量**守恒律（conservation law）**：
$$u_t + \bigl(H(u)\bigr)_x = 0 \quad (t > 0,\ x \in \mathbb{R}), \qquad u(0, x) = g(x).$$
（物理背景：若 $u$ 是某种物质的密度、$H(u)$ 是通量，则方程表示区间内总质量的变化率等于流入减去流出的净通量；Burgers 方程 $u_t + u u_x = 0$ 对应凸通量 $H(u) = \frac{1}{2}u^2$。）

即使初值光滑，非线性守恒律的特征线也可能在有限时间相交导致激波间断，因此需要**弱解**定义：将方程乘以任意测试函数 $v \in C_c^\infty([0, \infty) \times \mathbb{R})$ 在 $[0, \infty) \times \mathbb{R}$ 上积分，分部积分把导数全部转移到 $v$ 上（注意 $t = 0$ 处有边界项 $-\int_{\mathbb{R}} g(x)v(0, x)\,dx$），得到**弱解定义**：对一切 $v \in C_c^\infty([0, \infty) \times \mathbb{R})$，
$$\int_{\mathbb{R}} dx\int_0^\infty dt\,\bigl[u v_t + H(u) v_x\bigr] + \int_{\mathbb{R}} g(x)v(0, x)\,dx = 0.$$

1. **Rankine–Hugoniot（RH）条件（间断曲线的速度定律）**：设弱解 $u$ 在光滑间断曲线 $C: x = s(t)$ 的左右两侧区域 $V_\ell, V_r$ 内均 $C^1$，沿曲线 $C$ 的左、右极限分别记为 $u_\ell(t) := u(t, s(t)^-)$ 与 $u_r(t) := u(t, s(t)^+)$。取支集在 $t > 0$ 且跨过 $C$ 的测试函数 $v \in C_c^\infty(V_\ell \cup V_r \cup C)$，把弱解积分拆成 $V_\ell$ 与 $V_r$ 两半分别套用二维时空散度定理（其中左侧区域 $V_\ell$ 沿 $C$ 的外法向与 $(-\dot{s}(t), 1)$ 同向，右侧区域 $V_r$ 的外法向与之相反），两侧内部体积分因 $u_t + (H(u))_x = 0$ 消失，只剩曲线 $C$ 上的边界通量差：
   $$\int_C v\,\Bigl[(u_\ell - u_r)(-\dot{s}(t)) + \bigl(H(u_\ell) - H(u_r)\bigr)\cdot 1\Bigr]\frac{dS}{\sqrt{1 + \dot{s}(t)^2}} = 0.$$
   由 $v|_C$ 任意，即得 **Rankine–Hugoniot 条件**：
   $$\dot{s}(t)\bigl(u_\ell - u_r\bigr) = H(u_\ell) - H(u_r) \qquad \left(\text{对 Burgers 方程 } H(u) = \frac{1}{2}u^2\text{，即 } \dot{s}(t) = \frac{u_\ell + u_r}{2}\right).$$
2. **Lax 熵条件（唯一物理解判准）**：单靠弱解与 RH 条件解不唯一（例如激波倒放成非物理“膨胀激波”也满足 RH 条件）。在特征线图景中，物理激波是由两侧特征线撞击汇聚而成，即特征速度 $H'(u)$ 在激波左侧必须快于激波本身、右侧必须慢于激波本身（**Lax 熵条件**）：
   $$H'(u_\ell) > \dot{s}(t) > H'(u_r).$$
   对 Burgers 方程（$H'(u) = u$ 且 $\dot{s} = \frac{u_\ell + u_r}{2}$），这等价于
   $$u_\ell > \dot{s}(t) > u_r \qquad \Longleftrightarrow \qquad u_\ell > u_r.$$

---

### 工具 4：用 Hopf–Lax 公式求解 Burgers 方程（第 5 题核心方法）

Burgers 方程 $u_t + \bigl(\frac{1}{2}u^2\bigr)_x = 0$ 正是 Hamilton–Jacobi 方程 $w_t + \frac{1}{2}(w_x)^2 = 0$ 关于 $x$ 求导的结果！因此引入势函数 $w(t, x)$（满足 $w_x(t, x) = u(t, x)$）与初始势函数
$$G(x) := \int_0^x g(y)\,dy.$$
这里 $H(p) = \frac{1}{2}p^2$，由第 1 题 (a)（$r = s = 2$）其勒让德变换为 $L(q) = \frac{1}{2}q^2$。套用 Hopf–Lax 公式（工具 2）：
$$w(t, x) = \min_{y \in \mathbb{R}} \Phi_{t, x}(y), \qquad \Phi_{t, x}(y) := \frac{(x - y)^2}{2t} + G(y).$$

**怎样从极小化子 $y^*(t, x)$ 一步读出 $u(t, x) = w_x(t, x)$、稀疏波与激波**？
- 在 $y^*(t, x)$ 唯一的区域内，把 $\Phi_{t, x}(y^*(t, x))$ 对 $x$ 求导（无论 $y^*$ 是内点驻点还是钉在 $G$ 的折点 $y_0$ 上，都直接得到）
  $$u(t, x) = w_x(t, x) = \frac{x - y^*(t, x)}{t}.$$
  特别地：
  - 若 $y^*$ 落在 $G$ 光滑的区间内（$G'(y^*) = g(y^*)$），驻点条件 $\partial_y\Phi = -\frac{x - y^*}{t} + g(y^*) = 0$ 给出 $u(t, x) = g(y^*)$ 且 $x = y^* + t g(y^*)$（普通特征线）；
  - 若 $y^* = y_0$ 钉在 $G$ 的**凸折点**（$g(y_0^-) < g(y_0^+)$），则 $w(t, x) = \frac{(x - y_0)^2}{2t} + G(y_0)$，求导即自动长出**稀疏波** $u(t, x) = \frac{x - y_0}{t}$；
  - 若 $y_0$ 是 $G$ 的**凹折点**（$g(y_0^-) > g(y_0^+)$），由于 $\frac{(x - y)^2}{2t}$ 光滑而 $G$ 在 $y_0$ 处向下折弯，$y_0$ 永远无法成为严格极小点，而是引发左右分支竞争产生**激波**。
- 当两个不同极小点 $y_1^* < y_2^*$ 取得相同的全局最小值时，连结它们的曲线 $x = s(t)$ 就是激波位置；此时 $w$ 连续、$u = w_x$ 发生跳跃，且由 $y_1^* < y_2^*$ 自动有 $u_\ell = \frac{x - y_1^*}{t} > \frac{x - y_2^*}{t} = u_r$，**RH 条件与 Lax 熵条件天然自动满足**！

---

## 第 1 题

**原题**：

1. Recall for $H : \mathbb{R}^n \to \mathbb{R}$ convex with superlinear growth, its convex dual (Legendre transform) is given by
   $$L(q) := H^*(q) = \sup_{p \in \mathbb{R}^n}\{p\cdot q - H(p)\},$$
   where $p\cdot q = p_1 q_1 + \cdots + p_n q_n$ is the dot product in $\mathbb{R}^n$.
   **(a)** [5 points] Show that if $H(p) = \frac{1}{r}|p|^r$, $r \in (1, \infty)$, then $L(q) = \frac{1}{s}|q|^s$, with $r^{-1} + s^{-1} = 1$.

   **(b)** [5 points] Let
   $$H(p) = \frac{1}{2}\sum_{i, j=1}^n a_{ij} p_i p_j + \sum_{i=1}^n b_i p_i,$$
   where $A = (a_{ij})$ is symmetric, positive definite. Compute $L(q)$.

**[Total for Question 1: 10 points]**

**解答**：

**核心思路**：直接计算凸对偶 $\sup_{p \in \mathbb{R}^n}\{p\cdot q - H(p)\}$ 时，最干净严谨的方式是先给出对一切 $p \in \mathbb{R}^n$ 成立的**上界不等式**，再显式构造**取等点 $p_*$**（不需要额外讨论二阶 Hessian 判定全局极大）。

- （a）用 Cauchy–Schwarz 不等式把向量内积化为模长乘积 $p\cdot q \le |p||q|$，再用标量 Young 不等式 $ab \le \frac{1}{r}a^r + \frac{1}{s}b^s$ 立即得上界 $\frac{1}{s}|q|^s$，再取与 $q$ 同向且满足 $|p|^{r-1} = |q|$ 的向量 $p_* = |q|^{s-2}q$ 即可精确取等；
- （b）将 $H(p)$ 写成矩阵二次型 $\frac{1}{2}p^{\mathsf{T}} A p + b^{\mathsf{T}} p$，利用对称正定矩阵 $A$ 可逆，直接对 $p^{\mathsf{T}}(q - b) - \frac{1}{2}p^{\mathsf{T}} A p$ 作**矩阵配方**，同时读出全局上界与唯一极大值点 $p_* = A^{-1}(q - b)$。

**(a)** 先证明标量 Young 不等式：对任意 $a, b \ge 0$ 与满足 $\frac{1}{r} + \frac{1}{s} = 1$ 的 $r, s \in (1, \infty)$，有
$$ab \le \frac{1}{r}a^r + \frac{1}{s}b^s.$$
*简明验证*：若 $a = 0$ 或 $b = 0$ 不等式显然成立；若 $a, b > 0$，由对数函数 $\ln$ 的严格凹性，
$$\ln(ab) = \frac{1}{r}\ln(a^r) + \frac{1}{s}\ln(b^s) \le \ln\!\left(\frac{1}{r}a^r + \frac{1}{s}b^s\right),$$
两边取指数即得 $ab \le \frac{1}{r}a^r + \frac{1}{s}b^s$。

回到高维情形。对任意 $p, q \in \mathbb{R}^n$，依次套用 Cauchy–Schwarz 不等式与上述 Young 不等式：
$$p\cdot q - \frac{1}{r}|p|^r \le |p|\,|q| - \frac{1}{r}|p|^r \le \left(\frac{1}{r}|p|^r + \frac{1}{s}|q|^s\right) - \frac{1}{r}|p|^r = \frac{1}{s}|q|^s.$$
对 $p \in \mathbb{R}^n$ 取上确界，得 $L(q) \le \frac{1}{s}|q|^s$。

另一方面，验证上界可以精确达到：
- 若 $q = 0$，取 $p_* = 0$，得 $p_*\cdot q - \frac{1}{r}|p_*|^r = 0 = \frac{1}{s}|0|^s$；
- 若 $q \ne 0$，取 $p_* := |q|^{s - 2}q$。注意由 $\frac{1}{r} + \frac{1}{s} = 1$ 有 $r(s - 1) = s$，故 $|p_*| = |q|^{s - 1}$、$|p_*|^r = |q|^{r(s - 1)} = |q|^s$ 且 $p_*\cdot q = |q|^s$，代入得
  $$p_*\cdot q - \frac{1}{r}|p_*|^r = |q|^s - \frac{1}{r}|q|^s = \left(1 - \frac{1}{r}\right)|q|^s = \frac{1}{s}|q|^s.$$

因此上确界恰为 $\frac{1}{s}|q|^s$，即证
$$\boxed{L(q) = \frac{1}{s}|q|^s, \qquad \frac{1}{r} + \frac{1}{s} = 1.}$$

**(b)** 将向量 $p, q, b \in \mathbb{R}^n$ 写成列向量，则 $H(p) = \frac{1}{2}p^{\mathsf{T}} A p + b^{\mathsf{T}} p$，所求为
$$L(q) = \sup_{p \in \mathbb{R}^n}\left\{p^{\mathsf{T}}(q - b) - \frac{1}{2}p^{\mathsf{T}} A p\right\}.$$
因为 $A$ 对称正定，故 $A$ 可逆，且 $A^{-1}$ 同样对称正定。记 $p_* := A^{-1}(q - b)$（从而 $A p_* = q - b$）。利用 $A$ 的对称性（$p^{\mathsf{T}} A p_* = p_*^{\mathsf{T}} A p$），作精确矩阵配方：
$$\begin{aligned}
p^{\mathsf{T}}(q - b) - \frac{1}{2}p^{\mathsf{T}} A p
&= p^{\mathsf{T}} A p_* - \frac{1}{2}p^{\mathsf{T}} A p \\
&= \frac{1}{2}p_*^{\mathsf{T}} A p_* - \frac{1}{2}(p - p_*)^{\mathsf{T}} A (p - p_*).
\end{aligned}$$
由于 $A$ 正定，对一切 $p \in \mathbb{R}^n$ 均有 $(p - p_*)^{\mathsf{T}} A (p - p_*) \ge 0$，且等号当且仅当 $p = p_*$ 时成立。因此上述表达式在 $p = p_* = A^{-1}(q - b)$ 处取得唯一全局最大值：
$$\frac{1}{2}p_*^{\mathsf{T}} A p_* = \frac{1}{2}\bigl(A^{-1}(q - b)\bigr)^{\mathsf{T}} A \bigl(A^{-1}(q - b)\bigr) = \frac{1}{2}(q - b)^{\mathsf{T}} A^{-1}(q - b).$$
写成分量形式即得
$$\boxed{L(q) = \frac{1}{2}(q - b)^{\mathsf{T}} A^{-1}(q - b) = \frac{1}{2}\sum_{i, j=1}^n (A^{-1})_{ij}(q_i - b_i)(q_j - b_j).}$$

---

## 第 2 题

**原题**：

2. [10 points] Let $H : \mathbb{R} \to \mathbb{R}$ be convex and $L = H^*$. We say $q \in \partial H(p)$, if
   $$H(r) \ge H(p) + q\cdot(r - p), \qquad \forall r \in \mathbb{R}.$$
   Show that
   $$q \in \partial H(p) \iff p \in \partial L(q) \iff p\cdot q = H(p) + L(q). \tag{1}$$

**[Total for Question 2: 10 points]**

**解答**：

**核心思路**：以等式 $pq = H(p) + L(q)$ 为枢纽建立双向等价链，核心依据是两条基本性质（工具 1）：**Fenchel–Young 不等式** $H(r) + L(q) \ge rq$ 与一维有限凸函数的**双对偶恒等式** $L^*(p) = H(p)$（后者即使不假定超线性增长也成立）。

*(细微说明：若 $H$ 未假定超线性增长，$L(q) = \sup_{r \in \mathbb{R}}\{rq - H(r)\}$ 可能在某些 $q$ 处取 $+\infty$；此时等式 $pq = H(p) + L(q)$ 与次微分 $p \in \partial L(q)$ 自然蕴含 $L(q) < \infty$。下面的证明对此情形同样完全严格。)*

按顺序证明两个等价关系：

**第一步：证明 $q \in \partial H(p) \Longleftrightarrow pq = H(p) + L(q)$。**

将次微分定义逐步做等价移项：
$$\begin{aligned}
q \in \partial H(p)
&\iff H(r) \ge H(p) + q(r - p), && \forall r \in \mathbb{R} \\
&\iff rq - H(r) \le pq - H(p), && \forall r \in \mathbb{R} \\
&\iff \sup_{r \in \mathbb{R}}\{rq - H(r)\} \le pq - H(p) \\
&\iff L(q) \le pq - H(p) \\
&\iff H(p) + L(q) \le pq.
\end{aligned}$$
另一方面，由 Fenchel–Young 不等式（工具 1），反向不等式 $H(p) + L(q) \ge pq$ 永远成立。因此 $H(p) + L(q) \le pq$ 精确等价于 $pq = H(p) + L(q)$（且自动保证 $L(q) = pq - H(p) < \infty$）。

**第二步：证明 $pq = H(p) + L(q) \Longleftrightarrow p \in \partial L(q)$。**

- **($\Longrightarrow$)** 假设 $pq = H(p) + L(q)$（从而 $L(q) < \infty$，且 $H(p) = pq - L(q)$）。对任意 $r \in \mathbb{R}$，由 Fenchel–Young 不等式有 $L(r) + H(p) \ge pr$。将 $H(p) = pq - L(q)$ 代入并移项：
  $$L(r) \ge pr - H(p) = pr - \bigl(pq - L(q)\bigr) = L(q) + p(r - q), \qquad \forall r \in \mathbb{R}.$$
  这正是 $p \in \partial L(q)$ 的定义！

- **($\Longleftarrow$)** 假设 $p \in \partial L(q)$，即 $L(q) < \infty$ 且 $L(r) \ge L(q) + p(r - q)$ 对一切 $r \in \mathbb{R}$ 成立。移项得
  $$pr - L(r) \le pq - L(q), \qquad \forall r \in \mathbb{R}.$$
  两边对 $r \in \mathbb{R}$ 取上确界，并利用一维有限凸函数的双对偶定理 $L^*(p) = H(p)$（工具 1）：
  $$H(p) = L^*(p) = \sup_{r \in \mathbb{R}}\{pr - L(r)\} \le pq - L(q) \implies H(p) + L(q) \le pq.$$
  再次结合 Fenchel–Young 不等式 $H(p) + L(q) \ge pq$，即得 $pq = H(p) + L(q)$。

综合两步，即证
$$\boxed{q \in \partial H(p) \iff p \in \partial L(q) \iff p\cdot q = H(p) + L(q). \quad \square}$$

---

## 第 3 题

**原题**：

3. [10 points] Use the Hopf–Lax formula to show that, if $u^i$, $i = 1, 2$, solve
   $$\begin{cases}
   u_t^i + H(\partial_x u^i) = 0, & (0, \infty) \times \mathbb{R}, \\
   u^i = g^i, & \{t = 0\} \times \mathbb{R},
   \end{cases}$$
   then the $L^\infty$-contraction holds
   $$\sup_{x \in \mathbb{R}} |u^1(t, x) - u^2(t, x)| \le \sup_{x \in \mathbb{R}} |g^1(x) - g^2(x)|, \qquad t > 0.$$

**[Total for Question 3: 10 points]**

**解答**：

**核心思路**：由 Hopf–Lax 公式，解表示为下确界 $u^i(t, x) = \inf_{y \in \mathbb{R}}\left\{t L\!\left(\frac{x - y}{t}\right) + g^i(y)\right\}$（工具 2）。下确界运算同时保持单调性与加常数平移不变性，因此把初值不等式 $g^1(y) \le g^2(y) + M$（其中 $M := \sup_{y \in \mathbb{R}}|g^1(y) - g^2(y)|$）逐点代进下确界里，三行即可完成证明。

记 $M := \sup_{y \in \mathbb{R}} |g^1(y) - g^2(y)|$。若 $M = +\infty$，所需不等式显然成立；以下设 $M < \infty$。

由 Hopf–Lax 公式（工具 2），对任意 $t > 0$ 与 $x \in \mathbb{R}$，解满足（这里写 $\inf$ 无需额外讨论极小点是否唯一或达到，同样严格）
$$u^i(t, x) = \inf_{y \in \mathbb{R}}\left\{t L\!\left(\frac{x - y}{t}\right) + g^i(y)\right\}, \qquad i = 1, 2.$$
由 $M$ 的定义，对一切 $y \in \mathbb{R}$ 均有 $g^1(y) \le g^2(y) + M$。在两边同时加上 $t L\!\left(\frac{x - y}{t}\right)$，得
$$t L\!\left(\frac{x - y}{t}\right) + g^1(y) \le t L\!\left(\frac{x - y}{t}\right) + g^2(y) + M, \qquad \forall y \in \mathbb{R}.$$
对两边关于 $y \in \mathbb{R}$ 取下确界（常数 $M$ 可以直接提到 $\inf$ 之外）：
$$u^1(t, x) = \inf_{y \in \mathbb{R}}\left\{t L\!\left(\frac{x - y}{t}\right) + g^1(y)\right\} \le \inf_{y \in \mathbb{R}}\left\{t L\!\left(\frac{x - y}{t}\right) + g^2(y)\right\} + M = u^2(t, x) + M,$$
即 $u^1(t, x) - u^2(t, x) \le M$。

交换 $u^1, g^1$ 与 $u^2, g^2$ 的角色，对称地得到 $u^2(t, x) - u^1(t, x) \le M$。因此对一切 $x \in \mathbb{R}$ 均有 $|u^1(t, x) - u^2(t, x)| \le M$。最后对 $x \in \mathbb{R}$ 取上确界，即证
$$\boxed{\sup_{x \in \mathbb{R}} |u^1(t, x) - u^2(t, x)| \le \sup_{x \in \mathbb{R}} |g^1(x) - g^2(x)|, \qquad t > 0. \quad \square}$$

---

## 第 4 题

**原题**：

4. [10 points] (Conservation law) Assume that $H(0) = 0$ and $u \in \mathcal{C}_c([0, \infty) \times \mathbb{R})$ is a weak solution to
   $$u_t + \bigl(H(u)\bigr)_x = 0, \qquad u(0, x) = g(x),$$
   that is, for every $v \in \mathcal{C}_c^\infty([0, \infty) \times \mathbb{R})$,
   $$\int_{\mathbb{R}} dx \int_0^\infty dt\,\bigl[u v_t + H(u) v_x\bigr] + \int_{\mathbb{R}} g(x)v(0, x)\,dx = 0.$$
   Show that
   $$\int_{-\infty}^\infty u(\cdot, t)\,dx = \text{constant},$$
   and identify the constant.
   *Hint:* take $v(t, x) = \phi(t)\chi(x)$ where $\chi(x) \approx \mathbb{1}_{[-R, R]}(x)$ for sufficiently large $R$.

**[Total for Question 4: 10 points]**

**解答**：

**核心思路**：（注：题干最后一行积分中写作 $u(\cdot, t)$，与前文方程 $u(0, x) = g(x)$ 的时间在前约定次序相反；下文统一沿用 $u(t, x)$ 记号，即证 $M(t) := \int_{-\infty}^\infty u(t, x)\,dx \equiv \int_{-\infty}^\infty g(x)\,dx$。）

若 $u$ 光滑，只需把方程对 $x \in \mathbb{R}$ 积分即可消去 $(H(u))_x$ 得 $\frac{d}{dt}\int u\,dx = 0$；对弱解则需把这一操作翻译到测试函数 $v(t, x) = \phi(t)\chi(x)$ 上：
1. 取光滑空间截断函数 $\chi \in C_c^\infty(\mathbb{R})$ 使它在 $u$ 的空间支集 $[-R, R]$ 上恒等于 $1$。于是在 $\chi'(x) \ne 0$ 的过渡带上必有 $u(t, x) = 0$，**结合条件 $H(0) = 0$** 使通量项 $H(u)\phi(t)\chi'(x)$ 恒为零；
2. 弱解方程立即化为关于总质量函数 $M(t) := \int_{\mathbb{R}} u(t, x)\,dx$ 与初值常数 $C := \int_{\mathbb{R}} g(x)\,dx$ 的一维积分方程 $\int_0^\infty (M(t) - C)\phi'(t)\,dt = 0$（对一切 $\phi \in C_c^\infty([0, \infty))$）；
3. **关键技巧**：因为允许 $\phi(0) \ne 0$，对**任意** $\psi \in C_c^\infty(0, \infty)$ 都可以构造原函数 $\phi(t) := -\int_t^\infty \psi(s)\,ds \in C_c^\infty([0, \infty))$ 使 $\phi' = \psi$，一次直接套用变分法基本引理，**同时**证明 $M(t)$ 为常数并锁定该常数恰好等于 $C = \int_{\mathbb{R}} g(x)\,dx$！

**第一步：选取空间截断函数 $\chi$ 并消去通量项。** 因为 $u \in C_c([0, \infty) \times \mathbb{R})$ 具有紧支集，存在充分大的 $R > 0$，使得对一切 $t \ge 0$ 与 $|x| \ge R$ 均有 $u(t, x) = 0$（特别地，当 $|x| \ge R$ 时 $g(x) = u(0, x) = 0$）。

选取一个光滑紧支空间截断函数 $\chi \in C_c^\infty(\mathbb{R})$，使得
$$\chi(x) = 1 \quad (\forall x \in [-R, R]), \qquad \operatorname{supp}\chi \subset [-R - 1, R + 1].$$
*(注：只需将示性函数 $\mathbb{1}_{[-R - 1/2, R + 1/2]}$ 与半径为 $1/4$ 的标准磨光核做卷积即可显式得到这样的 $\chi \in C_c^\infty(\mathbb{R})$。)*

对任意 $\phi \in C_c^\infty([0, \infty))$，定义测试函数 $v(t, x) := \phi(t)\chi(x) \in C_c^\infty([0, \infty) \times \mathbb{R})$。逐项检查弱解积分中的各项：
- 对任意 $(t, x) \in [0, \infty) \times \mathbb{R}$：若 $|x| \le R$，则 $\chi(x) \equiv 1$ 故 $\chi'(x) = 0$；若 $|x| > R$，则 $u(t, x) = 0$，由假设 $H(0) = 0$ 得 $H(u(t, x)) = 0$。因此在整个 $[0, \infty) \times \mathbb{R}$ 上恒有
  $$H\bigl(u(t, x)\bigr)v_x(t, x) = H\bigl(u(t, x)\bigr)\phi(t)\chi'(x) \equiv 0.$$
- 同理，因为 $|x| \le R$ 时 $\chi(x) = 1$ 而 $|x| > R$ 时 $u(t, x) = g(x) = 0$，处处有 $u(t, x)\chi(x) = u(t, x)$ 与 $g(x)\chi(x) = g(x)$。

将这些代入弱解定义，并由被积函数连续紧支套用 Fubini 定理交换积分次序，记
$$M(t) := \int_{-\infty}^\infty u(t, x)\,dx = \int_{-R}^R u(t, x)\,dx, \qquad C := \int_{-\infty}^\infty g(x)\,dx,$$
得到
$$\int_0^\infty M(t)\phi'(t)\,dt + C\phi(0) = 0, \qquad \forall \phi \in C_c^\infty([0, \infty)).$$

**第二步：同时证明 $M(t)$ 为常数并确定常数值 $C$。** 因 $\phi \in C_c^\infty([0, \infty))$ 在 $t$ 充分大时恒为零，由微积分基本定理有 $\phi(0) = -\int_0^\infty \phi'(t)\,dt$。代入上式整理得
$$\int_0^\infty \bigl(M(t) - C\bigr)\phi'(t)\,dt = 0, \qquad \forall \phi \in C_c^\infty([0, \infty)).$$

现任取 $\psi \in C_c^\infty(0, \infty)$（设 $\operatorname{supp}\psi \subset [a, b] \subset (0, \infty)$），定义函数
$$\phi(t) := -\int_t^\infty \psi(s)\,ds, \qquad t \ge 0.$$
直接验证：当 $t \ge b$ 时 $\phi(t) = 0$（紧支集含于 $[0, b]$），当 $0 \le t \le a$ 时 $\phi(t) = -\int_a^b \psi(s)\,ds$ 为常数，故 $\phi \in C_c^\infty([0, \infty))$ 且处处满足 $\phi'(t) = \psi(t)$。将其代入上式立得
$$\int_0^\infty \bigl(M(t) - C\bigr)\psi(t)\,dt = 0, \qquad \forall \psi \in C_c^\infty(0, \infty).$$
由于 $u \in C_c([0, \infty) \times \mathbb{R})$，函数 $M(t) = \int_{-R}^R u(t, x)\,dx$ 在 $[0, \infty)$ 上连续。由此必有 $M(t) - C \equiv 0$ 于 $(0, \infty)$（否则若某点 $t_0 > 0$ 处 $M(t_0) - C > 0$，由连续性在 $t_0$ 的某个小区间 $(t_0 - \delta, t_0 + \delta) \subset (0, \infty)$ 上 $M - C > 0$，取支集落在该小区间内的非负非零函数 $\psi \in C_c^\infty(0, \infty)$ 即得 $\int_0^\infty (M(t) - C)\psi(t)\,dt > 0$，矛盾；$< 0$ 同理）。再由 $t = 0$ 处的连续性，对一切 $t \ge 0$ 均有
$$\boxed{\int_{-\infty}^\infty u(t, x)\,dx = \int_{-\infty}^\infty g(x)\,dx \qquad (\forall t \ge 0).}$$

*(注：若 $u$ 在时间上也具有紧支集——严格按 $u \in C_c([0, \infty) \times \mathbb{R})$ 的字面含义——则当 $t$ 足够大时 $u(t, \cdot) \equiv 0$，此时该常数必然为 $0$；而上述完整证明同样原封不动地适用于物理上更常见、仅对每个有限时间段 $[0, T]$ 具紧空间支集的连续弱解，此时常数一般为非零初始总质量 $\int_{-\infty}^\infty g(x)\,dx$。)*

---

## 第 5 题

**原题**：

5. [10 points] Use the Hopf–Lax formula to solve the Burgers equation
   $$u_t + u\cdot u_x = 0, \qquad u(0, x) = g(x),$$
   with the initial condition
   $$g(x) = \begin{cases}
   1, & x < -1, \\
   0, & -1 < x < 0, \\
   2, & 0 < x < 1, \\
   0, & x > 1,
   \end{cases}$$
   and verify all the RH conditions and entropy condition along the shocks.

**[Total for Question 5: 10 points]**

**解答**：

**核心思路**：将 Burgers 方程 $u_t + (\frac{1}{2}u^2)_x = 0$ 对 $x$ 积分一次，引入满足 $w_x = u$ 的势函数 $w(t, x)$，它满足 Hamilton–Jacobi 方程 $w_t + \frac{1}{2}(w_x)^2 = 0$ 及初值 $w(0, x) = G(x) := \int_0^x g(z)\,dz$（工具 4）。由此用 Hopf–Lax 公式逐段极小化 $\Phi_{t, x}(y) = \frac{(x - y)^2}{2t} + G(y)$，再取 $u = w_x$ 即可求出全时空的唯一熵解。

在动手算之前，先从 $G(y) = \int_0^y g(z)\,dz$ 的折点凹凸性**一眼预判全局动力学图像**：
- $y = -1$（$g$ 从 $1$ 跌到 $0$）：凹折点 $\implies$ 立即生出向右运动的左激波 $s_1$（初速度 $\frac{1+0}{2} = \frac{1}{2}$）；
- $y = 0$（$g$ 从 $0$ 跳到 $2$）：凸折点 $\implies$ 立即展开速度从 $0$ 到 $2$ 的稀疏波扇形区 $u = \frac{x}{t}$；
- $y = 1$（$g$ 从 $2$ 跌到 $0$）：凹折点 $\implies$ 立即生出向右运动的右激波 $s_2$（初速度 $\frac{2+0}{2} = 1$）。

随后将发生**三次关键相互作用（四个时间阶段）**：
1. 在 $t = 1$：稀疏波右边界 $x = 2t$ 追上右激波 $x = 1 + t$（吞尽 $u = 2$ 常数区），此后右激波减速弯曲为抛物线 $s_2(t) = 2\sqrt{t}$；
2. 在 $t = 2$：左激波 $x = -1 + \frac{t}{2}$ 抵达 $x = 0$（吞尽中间 $u = 0$ 常数区），切入稀疏波，弯曲加速为 $s_1(t) = t - \sqrt{2t}$；
3. 在 $t_* = (2 + \sqrt{2})^2 = 6 + 4\sqrt{2}$：左激波 $s_1(t) = t - \sqrt{2t}$ 追上并撞击右激波 $s_2(t) = 2\sqrt{t}$（彻底吞尽稀疏波！），两道激波合并为唯一一道终极激波 $s_3(t) = 1 + \frac{t}{2}$（分隔左态 $u = 1$ 与右态 $u = 0$）。

下面用 Hopf–Lax 公式逐项精确推导出全部区域、激波曲线，并逐条验证 RH 条件与 Lax 熵条件。

---

### 第一步：构造初始势函数 $G(y)$ 与 Hopf–Lax 候选分支

引入初始势函数 $G(y) := \int_0^y g(z)\,dz$（工具 4），分段积分得连续分片线性函数：
$$G(y) = \begin{cases}
y + 1, & y \le -1, \\
0, & -1 \le y \le 0, \\
2y, & 0 \le y \le 1, \\
2, & y \ge 1.
\end{cases}$$
（直接核验在 $y = -1, 0, 1$ 处连续，且各开区间上 $G'(y) = g(y)$。）

由 Hopf–Lax 公式，势函数为
$$w(t, x) = \min_{y \in \mathbb{R}} \Phi_{t, x}(y), \qquad \Phi_{t, x}(y) := \frac{(x - y)^2}{2t} + G(y).$$
在四个闭区间上分别求 $\Phi_{t, x}(y)$ 的最小值（每个区间上 $\Phi_{t, x}$ 都是开口向上的严格凸二次函数）：

1. **区间 $I_1 = (-\infty, -1]$**（$G(y) = y + 1$）：$\Phi'(y) = \frac{y - x}{t} + 1 = 0 \iff y = x - t$。
   - 当 $x \le t - 1$ 时，极小点为 $y_1 = x - t \in I_1$，极小值为
     $$W_1(t, x) := \frac{t^2}{2t} + (x - t) + 1 = x - \frac{t}{2} + 1 \qquad \bigl(\text{对应 } u = \partial_x W_1 = 1\bigr).$$
   - 当 $x > t - 1$ 时，最小值在端点 $y = -1$ 取得，该点已包含在区间 $I_2$ 中。

2. **区间 $I_2 = [-1, 0]$**（$G(y) = 0$）：$\Phi(y) = \frac{(x - y)^2}{2t}$，极小点是 $[-1, 0]$ 中距 $x$ 最近的点：
   - 当 $x < -1$ 时，极小点为 $y = -1$，值 $\Phi(-1) = \frac{(x + 1)^2}{2t}$。注意此时 $x < -1 < t - 1$，而 $\Phi(-1) - W_1(t, x) = \frac{(x + 1 - t)^2}{2t} > 0$，故 $y = -1$ 永远严格输给 $W_1$（凹折点淘汰）。
   - 当 $-1 \le x \le 0$ 时，极小点为 $y_2 = x \in I_2$，极小值为
     $$W_2(t, x) := 0 \qquad \bigl(\text{对应 } u = \partial_x W_2 = 0\bigr).$$
   - 当 $x > 0$ 时，极小点钉在凸折点 $y_0 = 0$，极小值为
     $$W_0(t, x) := \frac{x^2}{2t} \qquad \left(\text{对应稀疏波 } u = \partial_x W_0 = \frac{x}{t}\right).$$

3. **区间 $I_3 = [0, 1]$**（$G(y) = 2y$）：$\Phi'(y) = \frac{y - x}{t} + 2 = 0 \iff y = x - 2t$。
   - 当 $x < 2t$ 时，最小值在左端点 $y = 0$ 取得，即上面已列出的 $W_0(t, x) = \frac{x^2}{2t}$。
   - 当 $2t \le x \le 2t + 1$ 时，极小点为 $y_3 = x - 2t \in I_3$，极小值为
     $$W_3(t, x) := \frac{(2t)^2}{2t} + 2(x - 2t) = 2x - 2t \qquad \bigl(\text{对应 } u = \partial_x W_3 = 2\bigr).$$
   - 当 $x > 2t + 1$ 时，最小值在右端点 $y = 1$ 取得，该点已包含在区间 $I_4$ 中。

4. **区间 $I_4 = [1, \infty)$**（$G(y) = 2$）：$\Phi(y) = \frac{(x - y)^2}{2t} + 2$：
   - 当 $x \ge 1$ 时，极小点为 $y_4 = x \in I_4$，极小值为
     $$W_4(t, x) := 2 \qquad \bigl(\text{对应 } u = \partial_x W_4 = 0\bigr).$$
   - 当 $x < 1$ 时，最小值在左端点 $y = 1$ 取得，值 $\Phi(1) = \frac{(x - 1)^2}{2t} + 2$。它同样永远严格落败（凹折点淘汰）：若 $x \le 0$，则 $W_2$ 或 $W_1$ 均 $\le 0 < 2 < \Phi(1)$；若 $0 < x < 1$ 且 $x \ge 2t$，则 $W_3 = 2x - 2t < 2 < \Phi(1)$；若 $0 < x < 1$ 且 $x < 2t$，则 $\Phi(1) - W_0 = \frac{1 - 2x + 4t}{2t} = \frac{1 + 2(2t - x)}{2t} > 0$。

综上，对一切 $(t, x) \in (0, \infty) \times \mathbb{R}$，全局最小值只需在以下 **5 个有效分支**（各自在其定义域内）中比较：
- $W_1(t, x) = x - \frac{t}{2} + 1$（定义域 $x \le t - 1$，$u = 1$）；
- $W_2(t, x) = 0$（定义域 $-1 \le x \le 0$，$u = 0$）；
- $W_0(t, x) = \frac{x^2}{2t}$（定义域 $x \ge 0$，$u = \frac{x}{t}$）；
- $W_3(t, x) = 2x - 2t$（定义域 $2t \le x \le 2t + 1$，$u = 2$）；
- $W_4(t, x) = 2$（定义域 $x \ge 1$，$u = 0$）。

---

### 第二步：逐阶段比较候选分支，得出全时空的显式解 $u(t, x)$

先算好几对关键分支的相等曲线（相交位置），下文直接调用：
- $W_1 = W_2 \iff x - \frac{t}{2} + 1 = 0 \iff x = -1 + \frac{t}{2}$；
- $W_3 = W_4 \iff 2x - 2t = 2 \iff x = 1 + t$；
- $W_0 = W_4 \iff \frac{x^2}{2t} = 2 \iff x = 2\sqrt{t}$（$x > 0$）；
- $W_1 = W_0 \iff x - \frac{t}{2} + 1 = \frac{x^2}{2t} \iff (x - t)^2 = 2t \iff x = t - \sqrt{2t}$（因为 $W_1$ 要求 $x \le t - 1 < t$，舍去正根 $t + \sqrt{2t}$）；
- $W_1 = W_4 \iff x - \frac{t}{2} + 1 = 2 \iff x = 1 + \frac{t}{2}$。

此外注意两条恒成立的支配关系：
- 在 $W_3$ 的定义域 $2t \le x \le 2t + 1$ 上，恒有 $W_0(t, x) - W_3(t, x) = \frac{(x - 2t)^2}{2t} \ge 0$（故只要 $W_3$ 有效，就压过 $W_0$）；
- 但当 $t > 1$ 时，在 $W_3$ 的整个定义域 $x \ge 2t$ 上恒有 $x \ge 2t > 2 > 1$（$W_4$ 有效）且 $W_3(t, x) = 2x - 2t \ge 2t > 2 = W_4(t, x)$，因此 **$t > 1$ 后 $W_3$ 永远淘汰**；
- 同理，当 $t > 2$ 时，在 $W_2$ 的整个定义域 $-1 \le x \le 0$ 上恒有 $x \le 0 < t - 1$（$W_1$ 有效）且 $W_1(t, x) = x - \frac{t}{2} + 1 \le 1 - \frac{t}{2} < 0 = W_2(t, x)$，因此 **$t > 2$ 后 $W_2$ 永远淘汰**。

下面按四个时间阶段逐一确定全局极小分支及 $u(t, x) = w_x(t, x)$：

#### 阶段 1：$0 < t \le 1$

此时 $t - 1 \le 0$（$W_1$ 只在 $x \le 0$ 有效）且 $2t \le 1 + t \le 2t + 1$。自左向右比较有效分支：
- $x < -1 + \frac{t}{2}$：仅 $W_1$（或 $W_1 < W_2$）胜出，$u = 1$；
- $-1 + \frac{t}{2} < x < 0$：$W_2 = 0 < W_1$ 胜出，$u = 0$；
- $0 < x < 2t$：$W_0 = \frac{x^2}{2t}$ 胜出（若 $x \ge 1$，因 $x < 2t \le 2$ 有 $W_0 < 2t \le 2 = W_4$），$u = \frac{x}{t}$；
- $2t < x < 1 + t$：$W_3 = 2x - 2t$ 压过 $W_0$ 且小于 $W_4 = 2$，胜出，$u = 2$；
- $x > 1 + t$：$W_4 = 2$ 小于 $W_3$ 与 $W_0$，胜出，$u = 0$。

（在 $t = 1$ 时刻，$2t = 1 + t = 2$，状态 $u = 2$ 缩成一点并彻底消失。）

#### 阶段 2：$1 < t \le 2$

如前所证，$W_3$ 已永久淘汰。只需在 $W_1, W_2, W_0, W_4$ 中比较：
- 在 $x < 0$ 上：$W_1$ 与 $W_2$ 仍在 $x = -1 + \frac{t}{2} \le 0$ 处交接；
- 在 $x > 0$ 上：先检查 $W_1$（在 $0 < x \le t - 1$ 内）能否击败 $W_0$：由于 $W_1 - W_0 = \frac{2t - (x - t)^2}{2t}$，当 $1 < t \le 2$ 时有 $t - \sqrt{2t} \le 0 < x < t$，故 $(x - t)^2 < t^2 \le 2t$，从而 $W_1 > W_0$ 恒成立！因此 $x > 0$ 上只需比较 $W_0 = \frac{x^2}{2t}$ 与 $W_4 = 2$（在 $x = 2\sqrt{t} > 2 > 1$ 处交接）：
  - $0 < x < 2\sqrt{t}$：$W_0$ 胜出，$u = \frac{x}{t}$；
  - $x > 2\sqrt{t}$：$W_4$ 胜出，$u = 0$。

（在 $t = 2$ 时刻，$-1 + \frac{t}{2} = 0$，中间 $u = 0$ 区域彻底消失。）

#### 阶段 3：$2 < t \le t_*$，其中 $t_* := (2 + \sqrt{2})^2 = 6 + 4\sqrt{2}$

如前所证，$W_2$ 与 $W_3$ 均已永久淘汰，只需比较 $W_1, W_0, W_4$。
- $W_1 < W_0 \iff x < t - \sqrt{2t}$（注意 $t - \sqrt{2t} > 0$ 且 $< t - 1$，故 $W_1$ 与 $W_0$ 在交点处均有效）；
- $W_0 < W_4 \iff x < 2\sqrt{t}$（注意 $2\sqrt{t} > 2\sqrt{2} > 1$，故 $W_4$ 有效）。

比较这两条激波曲线的左右顺序：
$$t - \sqrt{2t} < 2\sqrt{t} \iff \sqrt{t} < 2 + \sqrt{2} \iff t < (2 + \sqrt{2})^2 = 6 + 4\sqrt{2} =: t_*.$$
因此当 $2 < t \le t_*$ 时，三个区域依次排列为：
- $x < t - \sqrt{2t}$：$W_1$ 胜出（同时验证对 $x \ge 1$ 有 $W_1 \le W_0 < 2 = W_4$），$u = 1$；
- $t - \sqrt{2t} < x < 2\sqrt{t}$：$W_0$ 胜出（同时严格小于 $W_1$ 与 $W_4$），$u = \frac{x}{t}$；
- $x > 2\sqrt{t}$：$W_4$ 胜出（因 $x > 2\sqrt{t} > t - \sqrt{2t}$，若有 $W_1$ 有效则 $W_1 > W_0 > 2 = W_4$），$u = 0$。

（在碰撞时刻 $t_* = 6 + 4\sqrt{2}$，两条激波恰好在 $x_* = 2\sqrt{t_*} = 4 + 2\sqrt{2}$ 处相撞，稀疏波区域彻底消失，且此时 $W_1(t_*, x_*) = W_0(t_*, x_*) = W_4(t_*, x_*) = 2$。）

#### 阶段 4：$t > t_* = 6 + 4\sqrt{2}$

此时 $2\sqrt{t} < t - \sqrt{2t}$，因而对一切 $x \in \mathbb{R}$：若 $x \ge 2\sqrt{t}$ 则 $W_4 \le W_0$，若 $x < 2\sqrt{t} < t - \sqrt{2t}$ 则 $W_1 < W_0$——**$W_0$ 永久淘汰**！全局仅剩 $W_1$ 与 $W_4$ 竞争，它们的交接曲线为 $W_1 = W_4 \iff x = 1 + \frac{t}{2}$（易验 $1 + \frac{t}{2} \le t - 1 \iff t \ge 4$，对 $t > t_* \approx 11.66$ 严格满足，$W_1$ 与 $W_4$ 在交点均有效）：
- $x < 1 + \frac{t}{2}$：$W_1$ 胜出，$u = 1$；
- $x > 1 + \frac{t}{2}$：$W_4$ 胜出，$u = 0$。

---

### 完整解汇总

记 $t_* := 6 + 4\sqrt{2}$，则 Burgers 方程的唯一熵解为：

- **当 $0 < t \le 1$ 时**：
  $$u(t, x) = \begin{cases}
  1, & x < -1 + \dfrac{t}{2}, \\[6pt]
  0, & -1 + \dfrac{t}{2} < x < 0, \\[4pt]
  \dfrac{x}{t}, & 0 < x < 2t, \\[6pt]
  2, & 2t < x < 1 + t, \\[4pt]
  0, & x > 1 + t.
  \end{cases}$$
- **当 $1 < t \le 2$ 时**：
  $$u(t, x) = \begin{cases}
  1, & x < -1 + \dfrac{t}{2}, \\[6pt]
  0, & -1 + \dfrac{t}{2} < x < 0, \\[4pt]
  \dfrac{x}{t}, & 0 < x < 2\sqrt{t}, \\[4pt]
  0, & x > 2\sqrt{t}.
  \end{cases}$$
- **当 $2 < t \le 6 + 4\sqrt{2}$ 时**：
  $$u(t, x) = \begin{cases}
  1, & x < t - \sqrt{2t}, \\[4pt]
  \dfrac{x}{t}, & t - \sqrt{2t} < x < 2\sqrt{t}, \\[4pt]
  0, & x > 2\sqrt{t}.
  \end{cases}$$
- **当 $t > 6 + 4\sqrt{2}$ 时**：
  $$u(t, x) = \begin{cases}
  1, & x < 1 + \dfrac{t}{2}, \\[6pt]
  0, & x > 1 + \dfrac{t}{2}.
  \end{cases}$$

---

### 第三步：逐条验证全部激波上的 Rankine–Hugoniot 条件与 Lax 熵条件

对 Burgers 方程（通量 $H(u) = \frac{1}{2}u^2$），沿激波曲线 $x = s(t)$ 需验证（工具 3）：
- **RH 条件**：$\dot{s}(t) = \dfrac{u_\ell + u_r}{2}$；
- **Lax 熵条件**：$u_\ell > \dot{s}(t) > u_r$（等价于 $u_\ell > u_r$）。

全时空共有 5 段光滑激波弧，逐一核验如下：

1. **激波弧 1：$s_1(t) = -1 + \dfrac{t}{2}$，$t \in (0, 2)$**
   - 激波速度：$\dot{s}_1(t) = \dfrac{1}{2}$；
   - 两侧极限：$u_\ell = 1$，$u_r = 0$；
   - RH 条件：$\dfrac{u_\ell + u_r}{2} = \dfrac{1 + 0}{2} = \dfrac{1}{2} = \dot{s}_1(t)$（成立）；
   - 熵条件：$u_\ell = 1 > \dfrac{1}{2} > 0 = u_r$（成立）。

2. **激波弧 2：$s_2(t) = 1 + t$，$t \in (0, 1)$**
   - 激波速度：$\dot{s}_2(t) = 1$；
   - 两侧极限：$u_\ell = 2$，$u_r = 0$；
   - RH 条件：$\dfrac{u_\ell + u_r}{2} = \dfrac{2 + 0}{2} = 1 = \dot{s}_2(t)$（成立）；
   - 熵条件：$u_\ell = 2 > 1 > 0 = u_r$（成立）。

3. **激波弧 3：$s_2(t) = 2\sqrt{t}$，$t \in (1, 6 + 4\sqrt{2})$**
   - 激波速度：$\dot{s}_2(t) = \dfrac{1}{\sqrt{t}}$；
   - 两侧极限：$u_\ell = \dfrac{s_2(t)}{t} = \dfrac{2}{\sqrt{t}}$，$u_r = 0$；
   - RH 条件：$\dfrac{u_\ell + u_r}{2} = \dfrac{2/\sqrt{t} + 0}{2} = \dfrac{1}{\sqrt{t}} = \dot{s}_2(t)$（成立）；
   - 熵条件：$u_\ell = \dfrac{2}{\sqrt{t}} > \dfrac{1}{\sqrt{t}} > 0 = u_r$（成立）。

4. **激波弧 4：$s_1(t) = t - \sqrt{2t}$，$t \in (2, 6 + 4\sqrt{2})$**
   - 激波速度：$\dot{s}_1(t) = 1 - \dfrac{1}{\sqrt{2t}}$；
   - 两侧极限：$u_\ell = 1$，$u_r = \dfrac{s_1(t)}{t} = 1 - \sqrt{\dfrac{2}{t}}$；
   - RH 条件：$\dfrac{u_\ell + u_r}{2} = \dfrac{1 + \left(1 - \sqrt{2/t}\right)}{2} = 1 - \dfrac{1}{\sqrt{2t}} = \dot{s}_1(t)$（成立）；
   - 熵条件：因 $t > 2 > 0$，有 $u_\ell = 1 > 1 - \dfrac{1}{\sqrt{2t}} > 1 - \sqrt{\dfrac{2}{t}} = u_r$（成立）。

5. **激波弧 5（合并后的终极激波）：$s_3(t) = 1 + \dfrac{t}{2}$，$t \in (6 + 4\sqrt{2}, \infty)$**
   - 激波速度：$\dot{s}_3(t) = \dfrac{1}{2}$；
   - 两侧极限：$u_\ell = 1$，$u_r = 0$；
   - RH 条件：$\dfrac{u_\ell + u_r}{2} = \dfrac{1 + 0}{2} = \dfrac{1}{2} = \dot{s}_3(t)$（成立）；
   - 熵条件：$u_\ell = 1 > \dfrac{1}{2} > 0 = u_r$（成立）。

*(质量守恒交叉核验：相对以 $x = \frac{t}{2}$ 为界、左 $1$ 右 $0$ 的标准阶跃激波，初始数据 $g$ 在 $[-1, 1]$ 上的净质量盈余为 $\int_{-1}^0 (0 - 1)\,dx + \int_0^1 (2 - 0)\,dx = +1$；这恰好迫使最终合并后的激波向右平移 $1$ 个单位落在 $x = 1 + \frac{t}{2}$，与上面 Hopf–Lax 精确算出的终极激波完全一致。)* $\square$
