---
title: notes-on-hamilton–jacobi-equations
date: 2026-12-30
category: miscellaneous/inbox/unclassified
---

# 偏微分方程讲义（第七章 §7.1–7.6）：哈密顿–雅可比方程、守恒律与黏性解

**预设读者基础与定位**：本文预设读者掌握多元微积分（链式法则、Taylor 公式、散度定理与分部积分）、凸函数基本概念（Jensen 不等式、支撑超平面）以及第四章的标准磨光核，**不预设泛函分析或经典力学先修知识**。全文完整覆盖原讲义 §7.1–7.6 的全部定义、引理、命题、定理与例子，并修正原讲义中的多处符号错误、方向反写与证明缺口（参考 Evans §3.3、§3.4 与第 10 章）。

---

## 导言：非线性一阶方程为何不能停留在特征线，以及三条出路

本章研究非线性一阶偏微分方程的核心代表——**哈密顿–雅可比（Hamilton–Jacobi）方程**初值问题：
$$\begin{cases}
u_t + H(\nabla u, x, t) = 0, & (t, x) \in (0, \infty) \times \mathbb{R}^d, \\
u(0, x) = g(x), & x \in \mathbb{R}^d
\end{cases}$$
（若右端有源项 $F(t, x)$，即 $u_t + H(\nabla u, x) = F(t, x)$，等价于把哈密顿量改写为 $H(p, x) - F(t, x)$）。对一维无黏 Burgers 方程 $v_t + v v_x = 0$，写成 $v_t + (\frac{1}{2}v^2)_x = 0$ 并设 $v = u_x$ 对 $x$ 积分一次，即得最典型的哈密顿–雅可比方程 $u_t + \frac{1}{2}(u_x)^2 = 0$；反过来，对一般一维哈密顿–雅可比方程 $u_t + H(u_x) = 0$ 关于 $x$ 求导，就得到一维标量**守恒律** $v_t + [H(v)]_x = 0$。

**全章核心思路（从经典特征线失效到两套广义解理论）**：
1. **特征线 $\to$ 哈密顿方程 $\to$ 变分作用量（§7.1–7.3）**：对方程关于 $x$ 求导后用特征线法，立即得到经典力学中的**哈密顿常微分方程组**（§7.1）。但非线性方程的特征线在有限时间内会交叉，光滑解随即爆破。另一方面，哈密顿方程恰好等价于拉格朗日作用量泛函 $\int_0^t L(\dot{w}, w, s)\,ds$ 的欧拉–拉格朗日方程（§7.2），其中 $H$ 与 $L$ 通过凸对偶——**勒让德变换** $H = L^*, L = H^*$ 互相决定（§7.3）。
2. **用变分公式跨越特征线交叉：Hopf–Lax 公式与半凹性（§7.4）**：沿光滑特征线计算 $u(s, \eta(s))$ 的导数，恰好得到 $\frac{d}{ds}u(s, \eta(s)) = L(\dot{\eta}, \eta, s)$。由此顺理成章地把解写成对所有终点为 $x$ 的曲线取下确界的**变分公式**（当 $H = H(p)$ 时化简为一步极小化的 **Hopf–Lax 公式**）。该公式给出的函数全局 Lipschitz 连续、几乎处处满足方程，并在 $H$ 一致凸时自动具备**半凹性**（单侧二阶导数上界，排除了非物理折角）。
3. **两类不光滑解的正确刻画：守恒律（§7.5）与黏性解（§7.6）**：对散度形式的守恒律 $u_t + [H(u)]_x = 0$，可以乘测试函数分部积分把导数移到测试函数上，在间断曲线（激波）上导出 **Rankine–Hugoniot 跳跃条件** $\llbracket H(u)\rrbracket = \dot{s}\llbracket u\rrbracket$。但哈密顿–雅可比方程 $u_t + H(\nabla u, x) = F$ 不是散度形式，无法分部积分；破解之道是**消失黏性法**（加扩散项 $\varepsilon\Delta u^\varepsilon$ 再令 $\varepsilon \to 0^+$）结合**极值原理**，用光滑测试函数 $v$ 从上下方接触 $u$ 把导数转移到 $v$ 上，由此提炼出**黏性解**定义——它与经典解相容（定理 7.13）、自然包含变分公式解（命题 7.15），并通过“变量加倍”技巧保证**全局唯一性**（定理 7.16）。

### 本章高频前置工具（干净黑盒）

**1. 凸函数的基本性质**

定义在 $\mathbb{R}^d$ 上的凸函数 $L: \mathbb{R}^d \to \mathbb{R}$（对任意 $q_1, q_2 \in \mathbb{R}^d$ 与 $\tau \in [0, 1]$ 有 $L(\tau q_1 + (1-\tau)q_2) \le \tau L(q_1) + (1-\tau)L(q_2)$）自动在 $\mathbb{R}^d$ 上连续，并满足两条常用事实：
- **Jensen 不等式**：对任意可积函数 $f: [a, b] \to \mathbb{R}^d$，有 $L\!\left(\frac{1}{b-a}\int_a^b f(s)\,ds\right) \le \frac{1}{b-a}\int_a^b L(f(s))\,ds$；
- **支撑超平面定理**：对任意点 $q_0 \in \mathbb{R}^d$，存在向量 $a \in \mathbb{R}^d$（当 $L$ 在 $q_0$ 可微时即 $a = \nabla L(q_0)$），使仿射函数 $\ell(r) := L(q_0) + a\cdot(r - q_0)$ 在每一点都不超过 $L$，即 $L(r) \ge L(q_0) + a\cdot(r - q_0)$（$\forall r \in \mathbb{R}^d$）。

**2. Rademacher 定理**

开集 $U \subset \mathbb{R}^m$ 上的任意 Lipschitz 连续函数在 $U$ 上几乎处处可微（且满足微积分基本定理：对一维 Lipschitz 曲线 $w: [0, t] \to \mathbb{R}^d$，有 $w(t) - w(0) = \int_0^t \dot{w}(s)\,ds$）。

---

# 7.1 特征线法与哈密顿方程

考虑一般 $d$ 维哈密顿–雅可比方程
$$u_t + H(\nabla u, x, t) = 0.$$
方程关于 $\nabla u$ 非线性，不能直接读出特征速度。受 Burgers 方程启发，先**关于空间变量求导**，把方程化为关于梯度 $p(t, x) := \nabla_x u(t, x)$ 的拟线性方程组。

设 $u$ 光滑，对每个分量 $x_k$（$1 \le k \le d$）求偏导，并利用混合偏导相等 $\partial_{x_k} u_{x_j} = \partial_{x_j} u_{x_k} = \partial_{x_j} p_k$：
$$\partial_t p_k + \sum_{j=1}^d \partial_{p_j} H(p, x, t)\,\partial_{x_j} p_k + \partial_{x_k} H(p, x, t) = 0$$
（一维情形下即 $v := u_x$ 满足 $v_t + \partial_p H(v, x, t)\,v_x + \partial_x H(v, x, t) = 0$）。

前两项恰好是 $p_k$ 沿速度场 $\nabla_p H$ 的方向导数！因此令特征曲线 $\eta(s)$ 与沿线动量 $p(s) := \nabla u(s, \eta(s))$ 满足
$$\dot{\eta}(s) = \nabla_p H\bigl(p(s), \eta(s), s\bigr), \qquad \dot{p}(s) = -\nabla_x H\bigl(p(s), \eta(s), s\bigr).$$
这就是著名的**哈密顿方程（Hamilton's equations）**。

**命题 7.1（哈密顿量守恒）**：若哈密顿量不显含时间，即 $H(p, x, s) = H(p, x)$，则沿哈密顿方程的任意解，函数 $s \mapsto H(p(s), \eta(s))$ 恒为常数。

**证明**：由链式法则与哈密顿方程直接计算（修正原讲义自变量次序笔误）：
$$\frac{d}{ds}H\bigl(p(s), \eta(s)\bigr) = \nabla_p H\cdot\dot{p}(s) + \nabla_x H\cdot\dot{\eta}(s) = \nabla_p H\cdot(-\nabla_x H) + \nabla_x H\cdot(\nabla_p H) = 0. \quad \square$$
（物理背景：当 $H$ 不显含时间时，外力场是保守的，哈密顿量代表系统总能量，因而沿运动轨迹守恒。）

顺手记下沿特征线计算 $z(s) := u(s, \eta(s))$ 的导数——它直接预示了后文的变分公式：
$$\dot{z}(s) = u_t(s, \eta(s)) + \nabla u(s, \eta(s))\cdot\dot{\eta}(s) = p(s)\cdot\dot{\eta}(s) - H\bigl(p(s), \eta(s), s\bigr).$$

---

# 7.2 变分法与拉格朗日力学

非线性一阶方程的特征线会在有限时间内交叉（正如 Burgers 方程出现激波），导致经典解不复存在。为寻找能越过特征线交叉的解表示，我们转向变分法视角。

给定拉格朗日函数 $L(q, x, s)$（分别代表速度、位置与时间），考察固定两端点的**作用量变分问题**：
$$\inf_{w \in A} I[w] := \inf_{w \in A} \int_0^t L\bigl(\dot{w}(s), w(s), s\bigr)\,ds, \qquad A := \bigl\{w \in C^2([0, t]; \mathbb{R}^d) : w(0) = y,\ w(t) = x\bigr\}.$$

假设 $\eta \in A$ 是极小化子。任取两端为零的光滑扰动 $v \in C_0^2([0, t]; \mathbb{R}^d)$（即 $v(0) = v(t) = 0$，使 $\eta + \varepsilon v \in A$），则一元函数 $i(\varepsilon) := I[\eta + \varepsilon v]$ 在 $\varepsilon = 0$ 处取极小值，故 $i'(0) = 0$。对速度项分部积分（边界项 $[\nabla_q L\cdot v]_0^t = 0$ 消失）：
$$0 = i'(0) = \int_0^t \bigl(\nabla_q L\cdot\dot{v} + \nabla_x L\cdot v\bigr)\,ds = \int_0^t \left(-\frac{d}{ds}\bigl(\nabla_q L\bigr) + \nabla_x L\right)\cdot v\,ds.$$
由变分法基本引理（§4.8 引理 4.25），极小化轨迹 $\eta$ 必满足**欧拉–拉格朗日方程（Euler–Lagrange equation）**：
$$\frac{d}{ds}\Bigl(\nabla_q L\bigl(\dot{\eta}(s), \eta(s), s\bigr)\Bigr) = \nabla_x L\bigl(\dot{\eta}(s), \eta(s), s\bigr).$$

**例（势场中的质点运动）**：取 $L(q, x, s) = \frac{1}{2}m|q|^2 - \Phi(s, x)$（动能减势能），则 $\nabla_q L = mq$、$\nabla_x L = -\nabla_x\Phi(s, x)$，欧拉–拉格朗日方程化为牛顿第二定律：
$$m\ddot{\eta}(s) = -\nabla_x\Phi\bigl(s, \eta(s)\bigr).$$

**如何把二阶欧拉–拉格朗日方程变成一阶哈密顿方程？**
引入广义动量 $p(s) := \nabla_q L(\dot{\eta}(s), \eta(s), s)$。假设关系式 $p = \nabla_q L(q, x, s)$ 可关于速度解出 $q = q(p, x, s)$，定义哈密顿量（补齐原讲义遗漏的时间变量 $s$）
$$H(p, x, s) := p\cdot q(p, x, s) - L\bigl(q(p, x, s), x, s\bigr).$$
利用 $p = \nabla_q L(q, x, s)$，对 $p$ 与 $x$ 求导时涉及 $\frac{\partial q}{\partial p}$ 与 $\frac{\partial q}{\partial x}$ 的项恰好全部抵消：
$$\nabla_p H = q + \left(\frac{\partial q}{\partial p}\right)^{\mathsf{T}}\bigl(p - \nabla_q L\bigr) = q, \qquad \nabla_x H = \left(\frac{\partial q}{\partial x}\right)^{\mathsf{T}}\bigl(p - \nabla_q L\bigr) - \nabla_x L = -\nabla_x L.$$
结合欧拉–拉格朗日方程 $\dot{p}(s) = \frac{d}{ds}(\nabla_q L) = \nabla_x L$，立刻收回哈密顿方程：
$$\dot{\eta}(s) = q = \nabla_p H\bigl(p(s), \eta(s), s\bigr), \qquad \dot{p}(s) = -\nabla_x H\bigl(p(s), \eta(s), s\bigr).$$

---

# 7.3 勒让德变换（凸对偶）

在 §7.2 中我们靠假设“$p = \nabla_q L(q)$ 可逆”才由 $L$ 构造出 $H$。这一节去掉可微与显式求逆的限制，用凸分析的**勒让德变换**给出 $L$ 与 $H$ 之间完全对称的全局对应（本节暂去 $x, s$ 依赖，设 $L = L(q)$）。

设 $L: \mathbb{R}^d \to \mathbb{R}$ 是凸函数且在无穷远处**超线性增长**：
$$\lim_{|q|\to\infty}\frac{L(q)}{|q|} = +\infty.$$
定义 $L$ 的**勒让德变换（Legendre transform / Fenchel 共轭）** $L^*: \mathbb{R}^d \to \mathbb{R}$ 为（修正原讲义左端误写为 $L^*(q)$ 的笔误）：
$$H(p) := L^*(p) := \sup_{q \in \mathbb{R}^d}\bigl\{p\cdot q - L(q)\bigr\}.$$

**动机与几何直观**：
1. **与 §7.2 的衔接**：因 $L$ 超线性增长，对固定的 $p$，函数 $q \mapsto p\cdot q - L(q)$ 当 $|q| \to \infty$ 时趋于 $-\infty$，且连续，故必在某点 $q^*$ 处取到全局最大值。若 $L$ 在 $q^*$ 可微，取最大值的一阶必要条件 $\nabla_q(p\cdot q - L(q))|_{q = q^*} = 0$ 正是 $p = \nabla L(q^*)$，从而 $L^*(p) = p\cdot q^* - L(q^*)$，与 §7.2 完全吻合。
2. **几何意义（支撑超平面截距）**：考虑斜率为 $p$ 的超平面 $y = p\cdot q - c$。要求它处处位于 $L$ 的图像下方，即 $p\cdot q - c \le L(q)$（$\forall q$），等价于 $c \ge \sup_q\{p\cdot q - L(q)\} = L^*(p)$。因此 **$-L^*(p)$ 正是斜率为 $p$、紧贴 $L$ 图像下方的支撑超平面的纵截距**，而 $L(q) \ge p\cdot q - L^*(p)$ 就是该支撑超平面不等式（Fenchel–Young 不等式）。

先记录一条凸函数的逐点上确界引理：

**引理 7.3（凸函数族的上确界仍为凸函数）**：设 $\{\varphi_\alpha\}_{\alpha \in A}$ 是一族凸函数，若 $\varphi^*(x) := \sup_{\alpha \in A} \varphi_\alpha(x) < \infty$，则 $\varphi^*$ 也是凸函数。

**证明**：对任意 $x_1, x_2$ 与 $\tau \in [0, 1]$，直接由上确界的次可加性得
$$\varphi^*(\tau x_1 + (1 - \tau)x_2) = \sup_\alpha \varphi_\alpha(\tau x_1 + (1 - \tau)x_2) \le \sup_\alpha \bigl[\tau\varphi_\alpha(x_1) + (1 - \tau)\varphi_\alpha(x_2)\bigr] \le \tau\varphi^*(x_1) + (1 - \tau)\varphi^*(x_2). \quad \square$$
（几何等价看法：由支撑超平面刻画，若 $\varphi^*(x_0) > y_0$，则存在某个 $\varphi_\alpha$ 使 $\varphi_\alpha(x_0) > y_0$，取过 $(x_0, y_0)$ 且位于 $\varphi_\alpha$ 下方的超平面 $\ell$，它自然也位于 $\varphi^* \ge \varphi_\alpha$ 下方。）

**命题 7.2（勒让德变换的对偶性）**：设 $L: \mathbb{R}^d \to \mathbb{R}$ 凸且超线性增长，$H := L^*$。则 $H$ 也是凸且超线性增长的函数，并且满足对合对偶
$$L = H^* = L^{**}.$$

**证明**：
1. **凸性**：对每个固定 $q \in \mathbb{R}^d$，映射 $p \mapsto p\cdot q - L(q)$ 是关于 $p$ 的仿射函数（当然凸，修正原讲义误将变量写为 $q$ 的笔误），由凸函数族上确界的凸性（引理 7.3）立知 $p \mapsto H(p) = \sup_q\{p\cdot q - L(q)\}$ 是凸函数。
2. **超线性增长**：任取 $\lambda > 0$ 与非零 $p \in \mathbb{R}^d$，在上确界中代入方向与 $p$ 相同的向量 $q = \lambda\frac{p}{|p|}$（修正原讲义误写标量 $L(\lambda)$ 的笔误），因凸函数 $L$ 连续在闭球 $|q| \le \lambda$ 上有最大值：
   $$H(p) \ge p\cdot\left(\lambda\frac{p}{|p|}\right) - L\!\left(\lambda\frac{p}{|p|}\right) \ge \lambda|p| - \max_{|q|\le\lambda} L(q).$$
   两边除以 $|p|$ 取下极限得 $\liminf_{|p|\to\infty}\frac{H(p)}{|p|} \ge \lambda$。由 $\lambda > 0$ 任意即得 $\lim_{|p|\to\infty}\frac{H(p)}{|p|} = +\infty$。
3. **对偶性 $L = H^*$（几何上：凸函数是其全体支撑超平面的上包络）**：由 $H$ 的定义立得 Fenchel–Young 不等式 $H(p) + L(q) \ge p\cdot q$（$\forall p, q \in \mathbb{R}^d$），移项对 $p$ 取上确界得 $L(q) \ge \sup_p\{p\cdot q - H(p)\} = H^*(q)$。

   反之，固定 $q \in \mathbb{R}^d$。由凸函数的支撑超平面定理，存在 $a \in \mathbb{R}^d$ 使得 $L(r) \ge L(q) + a\cdot(r - q)$ 对所有 $r \in \mathbb{R}^d$ 成立。展开 $H^*(q)$ 并把外层的 $\sup_p$ 特化为取 $p = a$：
   $$H^*(q) = \sup_{p \in \mathbb{R}^d}\Bigl\{p\cdot q - \sup_{r \in \mathbb{R}^d}\bigl(p\cdot r - L(r)\bigr)\Bigr\} = \sup_{p \in \mathbb{R}^d}\inf_{r \in \mathbb{R}^d}\bigl\{p\cdot(q - r) + L(r)\bigr\} \ge \inf_{r \in \mathbb{R}^d}\bigl\{a\cdot(q - r) + L(r)\bigr\} \ge L(q).$$
   合并两方向即证 $H^* = L$。$\square$

### 配套习题（HW9 题 1–2）：勒让德变换计算与次微分对偶

**习题 1（典型哈密顿量的勒让德变换）**：设 $L(q) := H^*(q) = \sup_{p \in \mathbb{R}^n}\{p\cdot q - H(p)\}$。
1. 证明若 $H(p) = \dfrac{1}{r}|p|^r$（$r \in (1, \infty)$），则 $L(q) = \dfrac{1}{s}|q|^s$，其中 $r^{-1} + s^{-1} = 1$。
2. 设 $H(p) = \dfrac{1}{2}\sum_{i, j=1}^n a_{ij}p_i p_j + \sum_{i=1}^n b_i p_i$，其中矩阵 $A = (a_{ij})$ 对称正定，求 $L(q)$。

**解答**：

**(1)** 对任意 $p, q \in \mathbb{R}^n$，依次套用 Cauchy–Schwarz 不等式与标量 Young 不等式 $ab \le \frac{a^r}{r} + \frac{b^s}{s}$（$a, b \ge 0$）：
$$p\cdot q - \frac{1}{r}|p|^r \le |p||q| - \frac{1}{r}|p|^r \le \frac{1}{s}|q|^s,$$
对 $p$ 取上确界得 $L(q) \le \frac{1}{s}|q|^s$。反向只需构造等号点：当 $q = 0$ 时取 $p = 0$；当 $q \ne 0$ 时取 $p = |q|^{s - 2}q$，则 $p\cdot q = |q|^s$，且由 $r^{-1} + s^{-1} = 1$ 有 $r(s - 1) = s$，故 $|p|^r = |q|^{r(s - 1)} = |q|^s$，代入得 $p\cdot q - \frac{1}{r}|p|^r = (1 - \frac{1}{r})|q|^s = \frac{1}{s}|q|^s$。因此 $L(q) = \frac{1}{s}|q|^s$。

**(2)** 写成矩阵形式 $H(p) = \frac{1}{2}p^{\mathsf{T}}Ap + b^{\mathsf{T}}p$。因 $A$ 对称正定，其逆 $A^{-1}$ 也对称正定，直接配方：
$$p\cdot q - H(p) = (q - b)^{\mathsf{T}}p - \frac{1}{2}p^{\mathsf{T}}Ap = \frac{1}{2}(q - b)^{\mathsf{T}}A^{-1}(q - b) - \frac{1}{2}\bigl(p - A^{-1}(q - b)\bigr)^{\mathsf{T}}A\bigl(p - A^{-1}(q - b)\bigr).$$
第二项由 $A$ 正定恒 $\le 0$，且在 $p = A^{-1}(q - b)$ 处取到 $0$，立得 $L(q) = \dfrac{1}{2}(q - b)^{\mathsf{T}}A^{-1}(q - b)$。$\square$

---

**习题 2（次微分与 Fenchel–Young 等式）**：设 $H: \mathbb{R} \to \mathbb{R}$ 为凸函数，$L = H^*$。定义次微分 $q \in \partial H(p)$ 当且仅当 $H(r) \ge H(p) + q(r - p)$（$\forall r \in \mathbb{R}$）。证明：
$$q \in \partial H(p) \iff p \in \partial L(q) \iff p\cdot q = H(p) + L(q).$$

**解答**：

先证首尾等价。按定义把不等式移项，将 $r$ 与 $p$ 分离到两边：
$$q \in \partial H(p) \iff \forall r \in \mathbb{R},\ qr - H(r) \le pq - H(p) \iff L(q) = \sup_{r \in \mathbb{R}}\{qr - H(r)\} \le pq - H(p).$$
又由 $L = H^*$ 的定义恒有 Fenchel–Young 不等式 $L(q) \ge pq - H(p)$，故 $L(q) \le pq - H(p) \iff pq = H(p) + L(q)$。

再证 $p \in \partial L(q) \iff pq = H(p) + L(q)$。注意本题未假设 $H$ 超线性增长，故 $L$ 可能在某些点取 $+\infty$；但由凸函数 $H: \mathbb{R} \to \mathbb{R}$ 在任意点存在支撑线（例如某点 $p_0$ 处斜率 $q_0 \in \partial H(p_0)$ 使 $L(q_0) = p_0 q_0 - H(p_0) < \infty$），$L$ 不恒为 $+\infty$，于是当 $L(q) = +\infty$ 时两边均不成立（$p \in \partial L(q)$ 在 $r = q_0$ 处导出矛盾）。

下面设 $L(q) < \infty$。注意到勒让德对偶性证明（命题 7.2 第 3 步）仅依赖有限值凸函数在每点存在支撑超平面，并不需要超线性增长，故对一切 $p \in \mathbb{R}$ 仍有 $L^*(p) = \sup_{r \in \mathbb{R}}\{pr - L(r)\} = H(p)$。于是重复首段的移项变换：
$$p \in \partial L(q) \iff \forall r \in \mathbb{R},\ pr - L(r) \le pq - L(q) \iff H(p) = L^*(p) \le pq - L(q) \iff pq = H(p) + L(q). \quad \square$$

---

# 7.4 通过变分公式求解哈密顿–雅可比方程

回到初值问题 $\partial_t u + H(\nabla u, x, t) = 0$、$u(0, x) = g(x)$。在 §7.1 末尾我们看到，若光滑解存在，沿特征线 $\eta$ 有 $\frac{d}{ds}u(s, \eta(s)) = p\cdot\dot{\eta} - H(p, \eta, s) = L(\dot{\eta}, \eta, s)$，从 $0$ 积到 $t$ 恰好就是 $u(t, x) = \int_0^t L(\dot{\eta}(s), \eta(s), s)\,ds + g(\eta(0))$。为在特征线交叉后依然给出全局良定义的函数，自然提出**变分公式**：
$$u(t, x) := \inf\left\{\int_0^t L\bigl(\dot{w}(s), w(s), s\bigr)\,ds + g\bigl(w(0)\bigr) : w \text{ 在 } [0, t] \text{ 上 Lipschitz 连续，} w(t) = x\right\},$$
其中 $L = H^*$ 是 $H$ 关于 $p$ 的勒让德变换。下面分两种情形检验这一公式究竟在何种意义下解出哈密顿–雅可比方程。

## 7.4.1 Hopf–Lax 公式（$H = H(p)$ 仅依赖梯度）

本小节设 $H = H(p)$ 与 $L = L(q)$ 均为凸且超线性增长的互为勒让德变换的函数。当拉格朗日量不含位置 $x$ 与时间 $s$ 时，从起点 $y = w(0)$ 到终点 $x = w(t)$ 的所有曲线中，由凸性（Jensen 不等式）立知**匀速直线最省作用量**，于是无穷维变分瞬间塌缩为有限维极小化：

**引理 7.4（Hopf–Lax 公式）**：设 $g: \mathbb{R}^d \to \mathbb{R}$ 连续且至多线性增长（$|g(y)| \le A + B|y|$）。则上述变分公式化简为
$$u(t, x) = \min_{y \in \mathbb{R}^d}\left\{t L\!\left(\frac{x - y}{t}\right) + g(y)\right\} \qquad (t > 0,\ x \in \mathbb{R}^d).$$

**证明**：一方面，固定任意 $y \in \mathbb{R}^d$，取匀速直线 $w_0(s) := y + \frac{s}{t}(x - y)$（$s \in [0, t]$），其速度恒为 $\frac{x - y}{t}$，故 $u(t, x) \le \int_0^t L(\dot{w}_0(s))\,ds + g(y) = t L(\frac{x - y}{t}) + g(y)$，对 $y$ 取下确界得“$\le$”。

另一方面，对任意满足 $w(t) = x$ 的 Lipschitz 曲线 $w$，记 $y := w(0)$，因 $L$ 凸，由 **Jensen 不等式**（修正原讲义不等号方向反写的错误）：
$$\frac{1}{t}\int_0^t L(\dot{w}(s))\,ds \ge L\!\left(\frac{1}{t}\int_0^t \dot{w}(s)\,ds\right) = L\!\left(\frac{x - y}{t}\right),$$
两边乘 $t$ 并加 $g(y)$ 得 $\int_0^t L(\dot{w})\,ds + g(w(0)) \ge t L(\frac{x - y}{t}) + g(y) \ge \inf_y\{t L(\frac{x - y}{t}) + g(y)\}$，对 $w$ 取下确界得“$\ge$”。

最后验证最小值确实能取到：记 $\phi(y) := t L(\frac{x - y}{t}) + g(y)$，$L$ 与 $g$ 均连续故 $\phi$ 连续。令 $z = \frac{x - y}{t}$，则 $|y| \le |x| + t|z|$；由 $L$ 的超线性增长，当 $|z|$ 充分大时 $L(z) \ge (B + 1)|z|$，于是
$$\phi(y) \ge t(B + 1)|z| - A - B(|x| + t|z|) = t|z| - A - B|x| \to +\infty \qquad (|y| \to \infty).$$
连续且在无穷远处趋于 $+\infty$ 的函数必在 $\mathbb{R}^d$ 上取到全局最小值。$\square$

接下来的三个步骤构成检验 Hopf–Lax 解的标准三部曲：**动态规划（时间半群性）$\to$ Lipschitz 连续性 $\to$ 可微点处满足 PDE**。

**引理 7.5（动态规划原理 / 半群恒等式）**：对任意 $0 < s < t$ 与 $x \in \mathbb{R}^d$，有
$$u(t, x) = \inf_{y \in \mathbb{R}^d}\left\{(t - s)L\!\left(\frac{x - y}{t - s}\right) + u(s, y)\right\}$$
（当 $g$ 至多线性增长且连续时，由下文的连续性可知下确界亦可取到，即 $\min_y$）。直观上，从 $0$ 演化到 $t$ 等价于先演化到中间时刻 $s$，再以 $u(s, \cdot)$ 为新初值演化剩余时间 $t - s$。

**证明**（几何本质就是“两段直线拼折线拉直更省作用量”与“最优直线在时刻 $s$ 拦腰切开”；修正原讲义遗漏 $L$、误写 $u(y, z)$ 与 $\frac{x - z}{s}$ 等多处笔误）：
1. **证“$\le$”（拼两段直线并拉直）**：固定任意 $y \in \mathbb{R}^d$，由 Hopf–Lax 公式（引理 7.4）取 $z \in \mathbb{R}^d$ 使 $u(s, y) = s L(\frac{y - z}{s}) + g(z)$。把 $(0, z) \to (s, y)$ 与 $(s, y) \to (t, x)$ 拼成折线，单条直线 $(0, z) \to (t, x)$ 的平均速度正是两段速度的凸组合：
   $$\frac{x - z}{t} = \frac{t - s}{t}\cdot\frac{x - y}{t - s} + \frac{s}{t}\cdot\frac{y - z}{s}.$$
   由 $L$ 的凸性，乘以 $t$ 得 $t L(\frac{x - z}{t}) \le (t - s)L(\frac{x - y}{t - s}) + s L(\frac{y - z}{s})$，于是
   $$u(t, x) \le t L\!\left(\frac{x - z}{t}\right) + g(z) \le (t - s)L\!\left(\frac{x - y}{t - s}\right) + s L\!\left(\frac{y - z}{s}\right) + g(z) = (t - s)L\!\left(\frac{x - y}{t - s}\right) + u(s, y).$$
   对 $y$ 取下确界即得“$\le$”。
2. **证“$\ge$”（切开最优直线）**：取 $z \in \mathbb{R}^d$ 使 $u(t, x) = t L(\frac{x - z}{t}) + g(z)$，把这条最优直线在时刻 $s$ 处切开，切点为 $y := \frac{s}{t}x + \frac{t - s}{t}z$，两段斜率与整段完全一致：$\frac{x - y}{t - s} = \frac{y - z}{s} = \frac{x - z}{t}$。于是
   $$(t - s)L\!\left(\frac{x - y}{t - s}\right) + u(s, y) \le (t - s)L\!\left(\frac{x - z}{t}\right) + s L\!\left(\frac{y - z}{s}\right) + g(z) = t L\!\left(\frac{x - z}{t}\right) + g(z) = u(t, x).$$
   对 $y$ 取下确界即得“$\ge$”。$\square$

**引理 7.6（Lipschitz 连续性与初值衔接）**：若 $g$ 在 $\mathbb{R}^d$ 上 Lipschitz 连续（常数记为 $\operatorname{Lip}(g)$），则 $u$ 在 $[0, \infty)\times\mathbb{R}^d$ 上关于 $(t, x)$ 一致 Lipschitz 连续，且 $\lim_{t\to 0^+} u(t, x) = g(x)$（关于 $x$ 一致收敛）。

**证明**：
1. **关于空间 $x$ 的 Lipschitz 性**：固定 $t > 0$ 与 $x, x' \in \mathbb{R}^d$，记 $h := x' - x$，取 $y$ 使 $u(t, x) = t L(\frac{x - y}{t}) + g(y)$。在 $u(t, x')$ 的最小值中试用平移点 $y + h$（使速度 $\frac{x' - (y + h)}{t} = \frac{x - y}{t}$ 保持不变）：
   $$u(t, x') \le t L\!\left(\frac{x - y}{t}\right) + g(y + h) = u(t, x) + g(y + h) - g(y) \le u(t, x) + \operatorname{Lip}(g)|x' - x|.$$
   交换 $x, x'$ 即得 $|u(t, x') - u(t, x)| \le \operatorname{Lip}(g)|x' - x|$。
2. **关于时间 $t$ 的 Lipschitz 性与初值**：先在 $t = 0$ 处证 $|u(t, x) - g(x)| \le C t$。上界只需在 Hopf–Lax 公式（引理 7.4）中取 $y = x$：$u(t, x) \le t L(0) + g(x)$。下界利用 $g(y) \ge g(x) - \operatorname{Lip}(g)|x - y|$ 并换元 $z = \frac{x - y}{t}$：
   $$\begin{aligned}
   u(t, x) &\ge g(x) + \min_{y \in \mathbb{R}^d}\left\{t L\!\left(\frac{x - y}{t}\right) - \operatorname{Lip}(g)|x - y|\right\} \\
   &= g(x) - t\max_{z \in \mathbb{R}^d}\bigl\{\operatorname{Lip}(g)|z| - L(z)\bigr\} \\
   &= g(x) - t\max_{|w|\le\operatorname{Lip}(g)}\max_{z \in \mathbb{R}^d}\bigl\{w\cdot z - L(z)\bigr\} = g(x) - t\max_{|w|\le\operatorname{Lip}(g)} H(w),
   \end{aligned}$$
   其中倒数第二步用了 $|z| = \max_{|w|\le 1} w\cdot z$。记 $C := \max\bigl(|L(0)|, \max_{|w|\le\operatorname{Lip}(g)}|H(w)|\bigr)$，立得 $|u(t, x) - g(x)| \le C t$，特别地 $u(t, x) \to g(x)$ 一致成立。

   对一般 $0 < s < t$，由第 1 步已知 $\operatorname{Lip}(u(s, \cdot)) \le \operatorname{Lip}(g)$，在动态规划公式（引理 7.5）中把 $g$ 换成 $u(s, \cdot)$、把 $t$ 换成 $t - s$，重复上面完全相同的两步即得 $|u(t, x) - u(s, x)| \le C(t - s)$。$\square$

由 Rademacher 定理（前置工具 2），Lipschitz 函数 $u$ 在 $(0, \infty)\times\mathbb{R}^d$ 上几乎处处可微。下面证明它在每个可微点都满足哈密顿–雅可比方程：

**定理 7.7（Hopf–Lax 解满足 PDE）**：若由 Hopf–Lax 公式（引理 7.4）定义的 $u$ 在 $(t, x) \in (0, \infty)\times\mathbb{R}^d$ 处可微，则在该点满足
$$\partial_t u(t, x) + H(\nabla u(t, x)) = 0.$$

**证明**：分别利用动态规划（引理 7.5）和最优直线证明“$\le 0$”与“$\ge 0$”两个方向：
1. **证“$\le 0$”**：任取 $q \in \mathbb{R}^d$ 与 $h > 0$。在动态规划公式（引理 7.5）中从时刻 $t$ 推到 $t + h$，在 $y$ 中试用 $y = x$：
   $$u(t + h, x + hq) - u(t, x) = \min_y\left\{h L\!\left(\frac{x + hq - y}{h}\right) + u(t, y) - u(t, x)\right\} \le h L(q).$$
   两边除以 $h$ 并令 $h \to 0^+$，由 $(t, x)$ 处可微得 $\partial_t u + q\cdot\nabla u \le L(q)$，即 $\partial_t u + (q\cdot\nabla u - L(q)) \le 0$。此式对一切 $q \in \mathbb{R}^d$ 成立，对 $q$ 取上确界并利用 $H = L^*$ 立得 $\partial_t u + H(\nabla u) \le 0$。
2. **证“$\ge 0$”**：取 $z \in \mathbb{R}^d$ 达到最小值 $u(t, x) = t L(\frac{x - z}{t}) + g(z)$，记最优斜率 $q := \frac{x - z}{t}$。对 $0 < h < t$，令 $s := t - h$ 及共线分点 $y := \frac{s}{t}x + \frac{h}{t}z = x - hq$（于是 $\frac{y - z}{s} = \frac{x - z}{t} = q$）。直接相减：
   $$u(t, x) - u(t - h, x - hq) \ge \bigl[t L(q) + g(z)\bigr] - \bigl[s L(q) + g(z)\bigr] = h L(q).$$
   两边除以 $h$ 并令 $h \to 0^+$，由 $(t, x)$ 处可微得 $\partial_t u + q\cdot\nabla u \ge L(q)$，从而
   $$\partial_t u + H(\nabla u) = \partial_t u + \sup_{\widetilde{q}}\{\widetilde{q}\cdot\nabla u - L(\widetilde{q})\} \ge \partial_t u + q\cdot\nabla u - L(q) \ge 0. \quad \square$$

### 配套习题（HW9 题 3）：Hopf–Lax 解的 $L^\infty$ 压缩性

**题目**：设 $u^i$（$i = 1, 2$）是由 Hopf–Lax 公式给出的一维方程 $u_t^i + H(\partial_x u^i) = 0$（于 $(0, \infty)\times\mathbb{R}$）、初值 $u^i(0, \cdot) = g^i$ 的解。证明对一切 $t > 0$ 成立 $L^\infty$ 压缩性：
$$\sup_{x \in \mathbb{R}}|u^1(t, x) - u^2(t, x)| \le \sup_{x \in \mathbb{R}}|g^1(x) - g^2(x)|.$$

**解答**：记 $M := \sup_{y \in \mathbb{R}}|g^1(y) - g^2(y)|$（若 $M = +\infty$ 则不等式平凡成立）。对任意 $t > 0$ 与 $x, y \in \mathbb{R}$，由 $g^1(y) \le g^2(y) + M$ 及 Hopf–Lax 公式（引理 7.4）有
$$u^1(t, x) \le t L\!\left(\frac{x - y}{t}\right) + g^1(y) \le t L\!\left(\frac{x - y}{t}\right) + g^2(y) + M.$$
右端关于 $y \in \mathbb{R}$ 取下确界即得 $u^1(t, x) \le u^2(t, x) + M$。对称交换 $u^1, u^2$ 得 $|u^1(t, x) - u^2(t, x)| \le M$（$\forall x \in \mathbb{R}$），对 $x$ 取上确界即证。$\square$

## 7.4.2 一般情形（带源项 $\partial_t u + H(\nabla u) = F(t, x)$）

现在把源项 $F(t, x)$ 加回来，考察初值问题
$$\partial_t u + H(\nabla u) = F(t, x), \qquad u(0, x) = g(x),$$
其中 $H, L$ 仍为凸、超线性增长且互为勒让德变换的函数。由于 $F(s, w(s))$ 依赖位置 $w(s)$，最优轨迹不再是直线，回到完整的曲线变分公式：
$$u(t, x) := \inf\left\{g(w(0)) + \int_0^t \bigl[L(\dot{w}(s)) + F(s, w(s))\bigr]\,ds : w \text{ Lipschitz，} w(t) = x\right\}.$$
（当 $F \equiv 0$ 时退化为 Hopf–Lax 公式（引理 7.4）。）我们按完全相同的三步走通理论。

**引理 7.8（带源项的动态规划原理）**：对任意 $0 < s < t$ 与 $x \in \mathbb{R}^d$，有（修正原讲义误将 $w(s)$ 写为 $w(0)$ 的笔误）：
$$u(t, x) = \inf\left\{u(s, w(s)) + \int_s^t \bigl[L(\dot{w}(r)) + F(r, w(r))\bigr]\,dr : w \text{ 在 } [s, t] \text{ 上 Lipschitz，} w(t) = x\right\}.$$

**证明**：对任意 $t_1 < t_2$ 与 $z, y \in \mathbb{R}^d$，定义两点间的最小作用量
$$A_{z, y}^{t_1, t_2} := \inf\left\{\int_{t_1}^{t_2} \bigl[L(\dot{w}(r)) + F(r, w(r))\bigr]\,dr : w \text{ Lipschitz，} w(t_1) = z,\ w(t_2) = y\right\}.$$
对任意 $t_1 < t_2 < t_3$，任取从 $(t_1, x_1)$ 到 $(t_3, x_3)$ 的曲线可在 $t_2$ 处拆成两段，反之两段首尾相接于 $x_2$ 的曲线可拼成整段曲线，故有精确的复合等式
$$A_{x_1, x_3}^{t_1, t_3} = \inf_{x_2 \in \mathbb{R}^d}\bigl\{A_{x_1, x_2}^{t_1, t_2} + A_{x_2, x_3}^{t_2, t_3}\bigr\}.$$
又 $u(t, x) = \inf_y \{g(y) + A_{y, x}^{0, t}\}$。于是：
- 对任意 $y, z$，有 $u(t, x) \le g(y) + A_{y, x}^{0, t} \le g(y) + A_{y, z}^{0, s} + A_{z, x}^{s, t}$；先对 $y$ 取下确界得 $u(t, x) \le u(s, z) + A_{z, x}^{s, t}$，再对 $z$ 取下确界得“$\le$”。
- 反过来，对任意 $\varepsilon > 0$，取 $y^*$ 使 $g(y^*) + A_{y^*, x}^{0, t} \le u(t, x) + \varepsilon$，再取 $z^*$ 使 $A_{y^*, z^*}^{0, s} + A_{z^*, x}^{s, t} \le A_{y^*, x}^{0, t} + \varepsilon$，于是
  $$u(t, x) \ge g(y^*) + A_{y^*, x}^{0, t} - \varepsilon \ge \bigl[g(y^*) + A_{y^*, z^*}^{0, s}\bigr] + A_{z^*, x}^{s, t} - 2\varepsilon \ge u(s, z^*) + A_{z^*, x}^{s, t} - 2\varepsilon.$$
  由 $\varepsilon > 0$ 任意即得“$\ge$”。$\square$

**引理 7.9（带源项变分解的 Lipschitz 连续性）**：设 $F$ 有界（$\|F\|_{L^\infty} < \infty$），且 $g$ 与 $F(t, \cdot)$ 关于空间一致 Lipschitz 连续（常数均为 $K$）。则对任意有限时间 $T > 0$，$u$ 在 $[0, T] \times \mathbb{R}^d$ 上关于 $(t, x)$ 一致 Lipschitz 连续（且 $\lim_{t\to 0^+} u(t, x) = g(x)$）。

**证明**：
1. **关于空间 $x$ 的 Lipschitz 性**：固定 $t > 0$ 与 $x, \widehat{x} \in \mathbb{R}^d$。对任意 $y$ 与 $\varepsilon > 0$，取连接 $(0, y)$ 到 $(t, x)$ 的 Lipschitz 曲线 $w$ 使 $\int_0^t [L(\dot{w}) + F(s, w)]\,ds \le A_{y, x}^{0, t} + \varepsilon$。整体平移曲线为 $\widehat{w}(s) := w(s) + (\widehat{x} - x)$，则 $\dot{\widehat{w}} = \dot{w}$、$\widehat{w}(t) = \widehat{x}$、$\widehat{w}(0) = \widehat{y} := y + \widehat{x} - x$。代入 $u(t, \widehat{x})$ 得
   $$\begin{aligned}
   u(t, \widehat{x}) &\le g(\widehat{y}) + \int_0^t \bigl[L(\dot{w}(s)) + F(s, \widehat{w}(s))\bigr]\,ds \\
   &\le g(y) + K|\widehat{x} - x| + \bigl(A_{y, x}^{0, t} + \varepsilon\bigr) + \int_0^t \bigl|F(s, \widehat{w}(s)) - F(s, w(s))\bigr|\,ds \\
   &\le g(y) + A_{y, x}^{0, t} + \varepsilon + K(t + 1)|\widehat{x} - x|.
   \end{aligned}$$
   先对 $y$ 取下确界再令 $\varepsilon \to 0^+$，并交换 $x, \widehat{x}$，即得 $|u(t, \widehat{x}) - u(t, x)| \le K(t + 1)|\widehat{x} - x|$。
2. **关于时间 $t$ 的 Lipschitz 性**（补齐原讲义遗漏的 $\|F\|_{L^\infty}$ 项与 $K_T$ 常数）：记 $K_T := K(T + 1)$，对 $0 \le s < t \le T$，一方面在带源项动态规划原理（引理 7.8）中取常曲线 $w(r) \equiv x$，立得上界
   $$u(t, x) - u(s, x) \le A_{x, x}^{s, t} \le \int_s^t \bigl[L(0) + F(r, x)\bigr]\,dr \le (t - s)\bigl(L(0) + \|F\|_{L^\infty}\bigr).$$
   另一方面，对任意 $y \in \mathbb{R}^d$ 及从 $(s, y)$ 到 $(t, x)$ 的 Lipschitz 曲线 $w$，由 Jensen 不等式与 $F$ 有界得 $A_{y, x}^{s, t} \ge (t - s)L(\frac{x - y}{t - s}) - (t - s)\|F\|_{L^\infty}$；再结合第 1 步的空间 Lipschitz 估计 $u(s, y) - u(s, x) \ge -K_T|x - y|$，换元 $z = \frac{x - y}{t - s}$ 与无源情形（引理 7.6）同理得下界
   $$u(t, x) - u(s, x) \ge -(t - s)\|F\|_{L^\infty} + (t - s)\inf_z\bigl\{L(z) - K_T|z|\bigr\} = -(t - s)\left(\|F\|_{L^\infty} + \max_{|w|\le K_T} H(w)\right). \quad \square$$

**定理 7.10（带源项变分解满足 PDE）**：在带源项 Lipschitz 性条件（引理 7.9）下并设 $F$ 连续。若 $u$ 在 $(t, x) \in (0, T)\times\mathbb{R}^d$ 处可微，则在该点满足
$$\partial_t u(t, x) + H(\nabla u(t, x)) = F(t, x).$$

**证明**（修正原讲义 $o(1) \to o(h)$ 笔误，并补证近极小化曲线斜率 $q_h$ 一致有界，同时无需假设引理 7.8 的下确界一定取到）：
1. **证“$\le F(t, x)$”**：任取 $q \in \mathbb{R}^d$ 与 $h > 0$。在动态规划原理（引理 7.8）中沿匀速直线 $w(r) = x + (r - t)q$（$r \in [t, t + h]$）估算，由 $F$ 在 $(t, x)$ 处连续有 $\int_t^{t+h} F(r, w(r))\,dr = h F(t, x) + o(h)$，故
   $$u(t + h, x + hq) - u(t, x) \le A_{x, x + hq}^{t, t + h} \le h L(q) + h F(t, x) + o(h).$$
   两边除以 $h$ 令 $h \to 0^+$ 得 $\partial_t u + \nabla u\cdot q \le L(q) + F(t, x)$；对 $q$ 取上确界立得 $\partial_t u + H(\nabla u) \le F(t, x)$。
2. **证“$\ge F(t, x)$”**：对充分小的 $h > 0$，由动态规划原理（引理 7.8）取 $[t - h, t]$ 上满足 $w_h(t) = x$ 的近极小化 Lipschitz 曲线 $w_h$（记起点 $y_h := w_h(t - h)$），使
   $$u(t - h, y_h) + \int_{t-h}^t \bigl[L(\dot{w}_h(r)) + F(r, w_h(r))\bigr]\,dr \le u(t, x) + h^2.$$
   **关键先验界（说明 $w_h$ 贴近 $x$ 且平均斜率有界）**：由变分解的 Lipschitz 连续性（引理 7.9），$u(t, x) - u(t - h, y_h) \le C_1 h + K_T|x - y_h| \le C_1 h + K_T\int_{t-h}^t |\dot{w}_h|\,dr$，配合 $F \ge -\|F\|_{L^\infty}$ 移项得
   $$\int_{t-h}^t L(\dot{w}_h(r))\,dr \le C_2 h + K_T\int_{t-h}^t |\dot{w}_h(r)|\,dr.$$
   因 $L$ 超线性增长，存在常数 $M_0$ 使 $L(q) \ge (K_T + 1)|q| - M_0$（$\forall q \in \mathbb{R}^d$）。代入左边消去 $K_T\int |\dot{w}_h|$，立得 $\int_{t-h}^t |\dot{w}_h(r)|\,dr \le (C_2 + M_0)h =: R h$！

   由此立得两件决定性的事：其一，对一切 $r \in [t - h, t]$ 有 $|w_h(r) - x| \le \int_r^t |\dot{w}_h|\,d\tau \le Rh \to 0$，故由 $F$ 连续有 $\int_{t-h}^t F(r, w_h(r))\,dr = h F(t, x) + o(h)$；其二，记平均斜率 $q_h := \frac{x - y_h}{h}$，则 $|q_h| \le R$ 一致有界，从而 $(t - h, x - q_h h) \to (t, x)$ 且距离为 $O(h)$，在 $(t, x)$ 处套用可微性展开与对 $L$ 的 Jensen 不等式得
   $$h\partial_t u + h\nabla u\cdot q_h + o(h) = u(t, x) - u(t - h, x - q_h h) \ge h L(q_h) + h F(t, x) + o(h) - h^2.$$
   两边除以 $h$ 并利用 $\nabla u\cdot q_h - L(q_h) \le H(\nabla u)$，即得 $\partial_t u + H(\nabla u) \ge F(t, x) + o(1)$；令 $h \to 0^+$ 证毕。$\square$

## 7.4.3 半凹性（为何仅有“几乎处处解”不够，以及 $H$ 一致凸的正则化效应）

**为什么不能只把“几乎处处满足方程的 Lipschitz 函数”当作弱解？** 因为这样的解**不唯一**！看 Evans 的经典反例：
$$u_t + |u_x|^2 = 0 \quad (\text{于 }(0, \infty)\times\mathbb{R}), \qquad u(0, x) = 0.$$
除了显然的零解 $u_1 \equiv 0$ 之外，屋脊状函数 $u_2(t, x) := \min(0, |x| - t)$（即 $|x| \ge t$ 时取 $0$、$|x| < t$ 时取 $|x| - t$）也是 Lipschitz 连续且除直线 $x = 0, \pm t$ 外处处满足方程！区别在于：$u_2$ 在 $x = 0$ 处有**向上的尖角**（$u_{xx} = +\infty$）。为了排除这类非物理尖角，需要单侧的二阶导数上界——**半凹性**。

**定义（半凹函数）**：若存在常数 $C \in \mathbb{R}$ 使得对一切 $x, z \in \mathbb{R}^d$ 均有
$$f(x + z) + f(x - z) - 2f(x) \le C|z|^2,$$
则称 $f$ 是**半凹的（semiconcave）**（等价于 $x \mapsto f(x) - \frac{C}{2}|x|^2$ 是凹函数；当 $f \in C^2$ 时等价于 Hessian 矩阵有上界 $D^2 f \le C I$）。

下面证明：只要 $H$ 是一致凸的，无论初值 $g$ 多粗糙（哪怕一点也不半凹），变分解在任意 $t > 0$ 时都会自动变成半凹函数！为什么 $H$ 的“二阶导数有下界”（$D^2 H \ge \theta I$）会自动翻成 $L = H^*$ 的“二阶导数有上界”（$D^2 L \le \frac{1}{\theta}I$）？在一维光滑情形下，$q = H'(p)$ 与 $p = L'(q)$ 互为反函数，故 $L''(q) = \frac{1}{H''(p)} \le \frac{1}{\theta}$！下面的引理正是这一反函数求导关系的无导数定量版本（原讲义与 Evans 均留作习题，此处直接由对偶性给出 4 行证明）：

**引理 7.12（一致凸 $H$ 与对偶 $L = H^*$ 的定量估计）**：设 $H \in C^2(\mathbb{R}^d)$ 以常数 $\theta > 0$ 一致凸，即
$$\sum_{i, j=1}^d \partial_{p_i p_j} H(p)\,\xi_i\xi_j \ge \theta|\xi|^2, \qquad \forall p, \xi \in \mathbb{R}^d.$$
则对一切 $p_1, p_2, q_1, q_2 \in \mathbb{R}^d$，均有
$$H\!\left(\frac{p_1 + p_2}{2}\right) \le \frac{1}{2}H(p_1) + \frac{1}{2}H(p_2) - \frac{\theta}{8}|p_1 - p_2|^2, \qquad \frac{1}{2}L(q_1) + \frac{1}{2}L(q_2) \le L\!\left(\frac{q_1 + q_2}{2}\right) + \frac{1}{8\theta}|q_1 - q_2|^2.$$

**证明**：
1. **第一式**：记中点 $\bar{p} := \frac{p_1 + p_2}{2}$ 与半差 $h := \frac{p_1 - p_2}{2}$，使 $p_1 = \bar{p} + h$、$p_2 = \bar{p} - h$。在 $\bar{p}$ 处作二阶 Taylor 展开并代入一致凸性：$H(\bar{p} \pm h) = H(\bar{p}) \pm \nabla H(\bar{p})\cdot h + \frac{1}{2}h^{\mathsf{T}} D^2 H(\xi_\pm)h \ge H(\bar{p}) \pm \nabla H(\bar{p})\cdot h + \frac{\theta}{2}|h|^2$。两式平均即得 $\frac{1}{2}H(p_1) + \frac{1}{2}H(p_2) \ge H(\bar{p}) + \frac{\theta}{8}|p_1 - p_2|^2$。
2. **第二式（直接由第一式对偶推出）**：对任意 $p_1, p_2$，记 $\bar{p} := \frac{p_1 + p_2}{2}$、$\bar{q} := \frac{q_1 + q_2}{2}$，恒有代数恒等式 $\frac{1}{2}p_1\cdot q_1 + \frac{1}{2}p_2\cdot q_2 = \bar{p}\cdot\bar{q} + \frac{1}{4}(p_1 - p_2)\cdot(q_1 - q_2)$。减去第一式，并对 $(p_1 - p_2)$ 配平方（由 Cauchy–Young 不等式，$\frac{1}{4}u\cdot v - \frac{\theta}{8}|u|^2 \le \frac{1}{8\theta}|v|^2$）：
   $$\begin{aligned}
   \frac{1}{2}\bigl(p_1\cdot q_1 - H(p_1)\bigr) + \frac{1}{2}\bigl(p_2\cdot q_2 - H(p_2)\bigr)
   &\le \bigl(\bar{p}\cdot\bar{q} - H(\bar{p})\bigr) + \frac{1}{4}(p_1 - p_2)\cdot(q_1 - q_2) - \frac{\theta}{8}|p_1 - p_2|^2 \\
   &\le L(\bar{q}) + \frac{1}{8\theta}|q_1 - q_2|^2.
   \end{aligned}$$
   左端关于 $p_1, p_2$ 分别独立取上确界（利用 $L = H^*$）即证。$\square$

**定理 7.11（变分解的半凹性）**：在 $H$ 一致凸假设（引理 7.12）下，若 $F$ 关于空间的二阶导数一致有界（记 $\|D_x^2 F\|_\infty < \infty$），则变分解 $u$ 对一切 $t > 0$ 与 $x, z \in \mathbb{R}^d$ 满足
$$u(t, x + z) + u(t, x - z) - 2u(t, x) \le \left(\frac{1}{\theta t} + \frac{\|D_x^2 F\|_\infty}{3}t\right)|z|^2$$
（特别地，当 $F \equiv 0$ 时常数精确为 $\frac{1}{\theta t}$；在有限时间区间 $(0, T]$ 上总可写为 $\le \frac{C_T}{t}|z|^2$）。

**证明**（修正原讲义遗漏系数 $8$ 与 $t \in (0, T]$ 依赖的笔误）：固定 $t > 0$ 与 $x, z \in \mathbb{R}^d$。对任意满足 $w(t) = x$ 的 Lipschitz 曲线 $w$，保持起点 $w(0)$ 不动而把终点线性偏移到 $x \pm z$：
$$w_\pm(s) := w(s) \pm \frac{s}{t}z \qquad (s \in [0, t]).$$
则 $w_\pm(0) = w(0)$、$w_\pm(t) = x \pm z$，且速度为 $\dot{w}_\pm(s) = \dot{w}(s) \pm \frac{z}{t}$（速度差为 $\frac{2z}{t}$）。将 $L$ 的定量估计（引理 7.12 第二式）乘以 $2$（注意 $\frac{1}{4\theta}\left|\frac{2z}{t}\right|^2 = \frac{|z|^2}{\theta t^2}$）并对 $s \in [0, t]$ 积分：
$$\int_0^t \Bigl(L(\dot{w}_+(s)) + L(\dot{w}_-(s)) - 2L(\dot{w}(s))\Bigr)\,ds \le \int_0^t \frac{|z|^2}{\theta t^2}\,ds = \frac{1}{\theta t}|z|^2.$$
对 $F$ 项在 $w(s)$ 处作二阶 Taylor 展开得 $F(s, w_+) + F(s, w_-) - 2F(s, w) \le \|D_x^2 F\|_\infty \frac{s^2}{t^2}|z|^2$，积分得
$$\int_0^t \Bigl(F(s, w_+(s)) + F(s, w_-(s)) - 2F(s, w(s))\Bigr)\,ds \le \int_0^t \frac{s^2}{t^2}\|D_x^2 F\|_\infty |z|^2\,ds = \frac{\|D_x^2 F\|_\infty}{3}t|z|^2.$$
把两项与 $g(w_+(0)) + g(w_-(0)) = 2g(w(0))$ 合并，利用 $u(t, x \pm z) \le g(w_\pm(0)) + \int_0^t [L(\dot{w}_\pm) + F(s, w_\pm)]\,ds$ 得
$$u(t, x + z) + u(t, x - z) \le 2\left(g(w(0)) + \int_0^t \bigl[L(\dot{w}(s)) + F(s, w(s))\bigr]\,ds\right) + \left(\frac{1}{\theta t} + \frac{\|D_x^2 F\|_\infty}{3}t\right)|z|^2.$$
右端关于一切满足 $w(t) = x$ 的 Lipschitz 曲线 $w$ 取下确界，即证。$\square$

*(注：若在“几乎处处满足方程的 Lipschitz 解”之上附加半凹性条件，则解唯一——详见 Evans §3.3.3b 定理 7。下文 §7.6 将通过更普适的“黏性解”框架直接建立一般 $H(p, x)$ 的唯一性，不再需要 $H$ 的凸性。)*

---

# 7.5 守恒律与 Rankine–Hugoniot 条件

对一维哈密顿–雅可比方程 $U_t + H(U_x) = 0$ 关于 $x$ 求导并记 $u := U_x$，得到一维标量**守恒律（conservation law）**：
$$\partial_t u + [H(u)]_x = 0 \quad (\text{于 }(0, \infty)\times\mathbb{R}), \qquad u(0, x) = g(x).$$
（这里沿用原讲义记号，把通量函数仍记为 $H(u)$；当 $H(u) = \frac{1}{2}u^2$ 时即 Burgers 方程 $u_t + (\frac{1}{2}u^2)_x = 0$。）

因为特征线交叉后 $u$ 会出现**跳跃间断（激波）**，必须定义不需要 $u$ 可微的弱解。幸运的是，守恒律天然是时空散度形式 $\operatorname{div}_{t, x}(u, H(u)) = 0$：暂设 $u$ 光滑，任取在 $[0, \infty)\times\mathbb{R}$ 上光滑且紧支的测试函数 $v \in C_c^\infty([0, \infty)\times\mathbb{R})$（允许 $v(0, x) \ne 0$），乘方程并分部积分：
$$0 = \int_0^\infty\int_{\mathbb{R}} \bigl(u_t + [H(u)]_x\bigr)v\,dx\,dt = -\int_0^\infty\int_{\mathbb{R}} \bigl(u v_t + H(u) v_x\bigr)\,dx\,dt - \int_{\mathbb{R}} g(x)v(0, x)\,dx.$$

**定义（守恒律的弱解 / 积分解）**：称有界可测函数 $u \in L^\infty((0, \infty)\times\mathbb{R})$ 为上述初值问题的**弱解**，如果对一切 $v \in C_c^\infty([0, \infty)\times\mathbb{R})$ 均有
$$\int_0^\infty\int_{\mathbb{R}} \bigl(u v_t + H(u) v_x\bigr)\,dx\,dt + \int_{\mathbb{R}} g(x)v(0, x)\,dx = 0.$$

**间断曲线上必须满足什么跳跃条件？（Rankine–Hugoniot 条件）**
设开集 $V \subset (0, \infty)\times\mathbb{R}$ 被一条光滑间断曲线 $C = \{(t, x) : x = s(t)\}$ 分成左侧 $V_\ell := \{(t, x) \in V : x < s(t)\}$ 与右侧 $V_r := \{(t, x) \in V : x > s(t)\}$ 两部分；设 $u$ 是弱解，在 $V_\ell$ 与 $V_r$ 上分别属于 $C^1$（且沿 $C$ 的左、右极限 $u_\ell, u_r$ 存在）。

1. **两侧满足经典方程**：先取支集紧含于 $V_\ell$（或 $V_r$）的测试函数 $v$，分部积分得 $-\iint_{V_\ell}(u_t + [H(u)]_x)v\,dx\,dt = 0$，由变分法基本引理（§4.8 引理 4.25）知 $u_t + [H(u)]_x = 0$ 在 $V_\ell$ 与 $V_r$ 内处处成立。
2. **跨过曲线 $C$ 的散度定理**（修正原讲义 $V_\ell\cap V_r$ 混用以及把 $H(u)v_x$ 误写为 $H(u)v_t$ 的笔误）：现在取支集紧含于 $V$（允许在 $C$ 上非零、在 $\partial V$ 及 $t = 0$ 附近为零）的测试函数 $v \in C_c^\infty(V)$。注意到在 $(t, x)$ 平面上
   $$u v_t + H(u) v_x = \operatorname{div}_{t, x}\bigl(u v,\ H(u)v\bigr) - \bigl(u_t + [H(u)]_x\bigr)v.$$
   在 $V_\ell$ 与 $V_r$ 上分别套用二维散度定理——区域内部项因 $u_t + [H(u)]_x = 0$ 消失，$\partial V$ 上的边界项因 $v|_{\partial V} = 0$ 消失，**只剩下公共边界 $C$ 上的线积分**：
   $$\iint_{V_\ell}\bigl(u v_t + H(u) v_x\bigr)\,dt\,dx = \int_C \bigl(u_\ell,\ H(u_\ell)\bigr)\cdot\nu_\ell\, v\,dS, \qquad \iint_{V_r}\bigl(u v_t + H(u) v_x\bigr)\,dt\,dx = \int_C \bigl(u_r,\ H(u_r)\bigr)\cdot\nu_r\, v\,dS,$$
   其中 $\nu_\ell$ 是曲线 $C$ 指向 $V_r$ 的单位外法向，$\nu_r = -\nu_\ell$。两式相加等于 $0$，因 $v|_C$ 任意，沿 $C$ 必有
   $$\bigl(u_\ell - u_r,\ H(u_\ell) - H(u_r)\bigr)\cdot\nu_\ell = 0.$$
   曲线 $C$ 的参数表示为 $(t, s(t))$，切向量为 $(1, \dot{s}(t))$，指向 $x$ 增方向（$V_\ell \to V_r$）的单位法向量恰好是 $\nu_\ell = \frac{1}{\sqrt{1 + \dot{s}^2}}(-\dot{s},\ 1)$。代入上式立刻得到 **Rankine–Hugoniot 条件**：
   $$H(u_\ell) - H(u_r) = \dot{s}\,(u_\ell - u_r), \qquad \text{简记为 } \llbracket H(u) \rrbracket = \dot{s}\,\llbracket u \rrbracket$$
   （其中 $\llbracket f \rrbracket := f_\ell - f_r$ 表示跨过激波的跳跃量，$\dot{s}$ 为激波传播速度）。

**例（Burgers 方程的激波速度）**：取 $H(u) = \frac{1}{2}u^2$，Rankine–Hugoniot 条件给出
$$\dot{s} = \frac{\frac{1}{2}(u_\ell^2 - u_r^2)}{u_\ell - u_r} = \frac{u_\ell + u_r}{2},$$
即激波传播速度恰好等于左右两侧特征速度的算术平均值。

### 配套习题（HW9 题 4–5）：守恒律质量守恒与 Burgers 方程多激波求解

**习题 4（守恒律的质量守恒）**：设 $H(0) = 0$，$u \in C_c([0, \infty)\times\mathbb{R})$ 是守恒律 $u_t + [H(u)]_x = 0,\ u(0, x) = g(x)$ 的弱解，即对一切 $v \in C_c^\infty([0, \infty)\times\mathbb{R})$ 均有
$$\int_{\mathbb{R}} dx\int_0^\infty dt\bigl[u v_t + H(u)v_x\bigr] + \int_{\mathbb{R}} g(x)v(0, x)\,dx = 0.$$
证明总质量 $\int_{-\infty}^\infty u(t, x)\,dx$ 关于 $t \ge 0$ 为常数，并确定该常数。

**解答**：因 $u$ 紧支，存在 $R > 0$ 使 $\operatorname{supp}(u) \subset [0, \infty)\times[-R, R]$（从而 $\operatorname{supp}(g) \subset [-R, R]$），且总质量 $M(t) := \int_{-\infty}^\infty u(t, x)\,dx = \int_{-R}^R u(t, x)\,dx$ 关于 $t \in [0, \infty)$ 连续。

取光滑空间截断函数 $\chi \in C_c^\infty(\mathbb{R})$ 使 $\chi \equiv 1$ 于 $[-R, R]$。于是 $u\chi = u$、$g\chi = g$，且处处有 $H(u)\chi' \equiv 0$（在 $[-R, R]$ 内 $\chi' = 0$；在 $[-R, R]$ 外 $u = 0$，由假设 $H(0) = 0$ 得 $H(u) = 0$）。对任意 $\phi \in C_c^\infty([0, \infty))$，代入测试函数 $v(t, x) := \phi(t)\chi(x) \in C_c^\infty([0, \infty)\times\mathbb{R})$ 并由 Fubini 定理先对 $x$ 积分，得
$$\int_0^\infty M(t)\phi'(t)\,dt + \phi(0)\int_{\mathbb{R}} g(x)\,dx = 0.$$
任取 $0 < t_1 < t_2$ 与一维标准磨光核 $\eta_\varepsilon \in C_c^\infty(-\varepsilon, \varepsilon)$（$\int \eta_\varepsilon = 1$，$0 < \varepsilon < \min(t_1, \frac{t_2 - t_1}{2})$），令 $\phi_\varepsilon(t) := \int_0^t [\eta_\varepsilon(s - t_1) - \eta_\varepsilon(s - t_2)]\,ds$。则 $\phi_\varepsilon \in C_c^\infty(0, \infty)$（$\phi_\varepsilon(0) = 0$，且当 $t > t_2 + \varepsilon$ 时积分为 $1 - 1 = 0$），代入上式得
$$0 = \int_0^\infty M(t)\bigl[\eta_\varepsilon(t - t_1) - \eta_\varepsilon(t - t_2)\bigr]\,dt \xrightarrow{\varepsilon\to 0^+} M(t_1) - M(t_2)$$
（利用 $M$ 连续）。因此 $M(t) \equiv C$ 在 $(0, \infty)$ 上恒为常数；由 $M$ 在 $[0, \infty)$ 连续，$M(t) \equiv C$ 对一切 $t \ge 0$ 成立。最后任取 $\phi \in C_c^\infty([0, \infty))$ 使 $\phi(0) = 1$，代入即得 $0 = C\int_0^\infty \phi'(t)\,dt + \int_{\mathbb{R}} g\,dx = -C + \int_{\mathbb{R}} g\,dx$，故
$$\int_{-\infty}^\infty u(t, x)\,dx \equiv \int_{-\infty}^\infty g(x)\,dx \qquad (\forall t \ge 0). \quad \square$$

---

**习题 5（用 Hopf–Lax 公式求解多激波 Burgers 方程并检验 RH 与熵条件）**：用 Hopf–Lax 公式求解 Burgers 方程 $u_t + u u_x = 0,\ u(0, x) = g(x)$，其中
$$g(x) = \begin{cases}
1, & x < -1, \\
0, & -1 < x < 0, \\
2, & 0 < x < 1, \\
0, & x > 1,
\end{cases}$$
并检验所有激波曲线上的 Rankine–Hugoniot 条件与 Lax 熵条件。

*(注：对通量 $H$ 严格凸的一维守恒律，物理可容许激波除满足 Rankine–Hugoniot 条件 $\dot{s} = \frac{H(u_\ell) - H(u_r)}{u_\ell - u_r}$ 外，还须满足 **Lax 熵条件** $H'(u_\ell) > \dot{s} > H'(u_r)$——几何上即特征线从左右两侧撞入激波而非从激波凭空生出。对 Burgers 方程 $H(u) = \frac{1}{2}u^2$，这正是 $u_\ell > \dot{s} = \frac{u_\ell + u_r}{2} > u_r$，等价于 $u_\ell > u_r$。)*

**解答**：

**第一步：写出 Hopf–Lax 极小化与全部候选分支。** 令 $U_x = u$，方程化为哈密顿–雅可比方程 $U_t + \frac{1}{2}(U_x)^2 = 0$，初值取原函数
$$G(y) := \int_0^y g(s)\,ds = \begin{cases}
y + 1, & y \le -1, \\
0, & -1 \le y \le 0, \\
2y, & 0 \le y \le 1, \\
2, & y \ge 1.
\end{cases}$$
因 $H(p) = \frac{1}{2}p^2$ 的勒让德变换为 $L(q) = \frac{1}{2}q^2$，由 Hopf–Lax 公式（引理 7.4），$U(t, x) = \min_{y \in \mathbb{R}}\Phi_{t, x}(y)$，其中 $\Phi_{t, x}(y) := \frac{(x - y)^2}{2t} + G(y)$，且在可微点 $u = U_x$。

分别考察四段光滑区间内部的驻点 $\Phi'_{t, x}(y) = \frac{y - x}{t} + g(y) = 0$，以及三个角点 $y = -1, 0, 1$：在 $y = -1$ 处左斜率 $1 > 0 =$ 右斜率，在 $y = 1$ 处左斜率 $2 > 0 =$ 右斜率，二者均为凹角点，故 $\Phi_{t, x}$ 绝不可能在 $y = \pm 1$ 取局部极小；仅在凸角点 $y = 0$ 处，当左导数 $-\frac{x}{t} \le 0$ 且右导数 $-\frac{x}{t} + 2 \ge 0$（即 $0 \le x \le 2t$）时为局部极小。因此全部 5 个有效候选分支为：
- $V_1(t, x) = x - \dfrac{t}{2} + 1$（驻点 $y = x - t \le -1$，即 $x \le t - 1$），对应 $u = 1$；
- $V_2(t, x) = 0$（驻点 $y = x \in [-1, 0]$，即 $-1 \le x \le 0$），对应 $u = 0$；
- $V_0(t, x) = \dfrac{x^2}{2t}$（凸角点 $y = 0$，有效区 $0 \le x \le 2t$），对应稀疏波 $u = \dfrac{x}{t}$；
- $V_3(t, x) = 2x - 2t$（驻点 $y = x - 2t \in [0, 1]$，即 $2t \le x \le 2t + 1$），对应 $u = 2$；
- $V_4(t, x) = 2$（驻点 $y = x \ge 1$，即 $x \ge 1$），对应 $u = 0$。

**第二步：按时间演化的四个阶段取最小值（追踪波系碰撞）。** 初始时刻有两个压缩间断 $x = -1$（$1 \to 0$，激波 $V_1 = V_2 \implies s_1(t) = \frac{t}{2} - 1$）与 $x = 1$（$2 \to 0$，激波 $V_3 = V_4 \implies s_2(t) = t + 1$），以及一个膨胀间断 $x = 0$（产生稀疏扇 $0 < x < 2t$）。依次比较相邻分支的切换点与临界碰撞时刻：

1. **阶段一（$0 < t \le 1$）**：三个波系互不干扰（$s_1(t) = \frac{t}{2} - 1 < 0 < 2t \le t + 1 = s_2(t)$）。最小值依次取 $V_1, V_2, V_0, V_3, V_4$，给出
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} - 1, \\
   0, & \frac{t}{2} - 1 < x < 0, \\
   \frac{x}{t}, & 0 < x < 2t, \\
   2, & 2t < x < t + 1, \\
   0, & x > t + 1.
   \end{cases}$$
   至 $t = 1$ 时稀疏扇右前缘 $x = 2t$ 在 $x = 2$ 处追上右激波 $s_2(t) = t + 1$，平台 $V_3$ 消失。

2. **阶段二（$1 < t \le 2$）**：右侧切换变为 $V_0 = V_4 \iff \frac{x^2}{2t} = 2 \iff s_2(t) = 2\sqrt{t}$（满足 $1 < 2\sqrt{t} < 2t$），而左激波 $s_1(t) = \frac{t}{2} - 1 \le 0$ 尚未到达稀疏扇左缘 $x = 0$。最小值依次取 $V_1, V_2, V_0, V_4$，给出
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} - 1, \\
   0, & \frac{t}{2} - 1 < x < 0, \\
   \frac{x}{t}, & 0 < x < 2\sqrt{t}, \\
   0, & x > 2\sqrt{t}.
   \end{cases}$$
   至 $t = 2$ 时左激波 $s_1(t) = \frac{t}{2} - 1$ 到达 $x = 0$，平台 $V_2$ 消失。

3. **阶段三（$2 < t \le 6 + 4\sqrt{2}$）**：左侧切换变为 $V_1 = V_0 \iff x - \frac{t}{2} + 1 = \frac{x^2}{2t} \iff (x - t)^2 = 2t$，结合 $V_1$ 的有效范围 $x \le t - 1$ 取较小根 $s_1(t) = t - \sqrt{2t}$。两道弯曲激波相遇于 $t - \sqrt{2t} = 2\sqrt{t} \iff \sqrt{t} = 2 + \sqrt{2}$，即合并时刻 $t_* := (2 + \sqrt{2})^2 = 6 + 4\sqrt{2}$（位置 $x_* = 2\sqrt{t_*} = 4 + 2\sqrt{2}$）。此前始终有 $0 < s_1(t) < s_2(t) < 2t$，且在 $V_1 = V_4$ 的交线 $x = \frac{t}{2} + 1$ 上有 $V_0(t, \frac{t}{2} + 1) = \frac{(t + 2)^2}{8t} < 2 = V_1 = V_4$（等价于 $t^2 - 12t + 4 < 0$），故最小值依次取 $V_1, V_0, V_4$：
   $$u(t, x) = \begin{cases}
   1, & x < t - \sqrt{2t}, \\
   \frac{x}{t}, & t - \sqrt{2t} < x < 2\sqrt{t}, \\
   0, & x > 2\sqrt{t}.
   \end{cases}$$

4. **阶段四（$t > 6 + 4\sqrt{2}$）**：稀疏扇 $V_0$ 被完全吞没（在 $x = \frac{t}{2} + 1$ 处已有 $V_0 > 2$），两激波合二为一，切换由 $V_1 = V_4 \iff x - \frac{t}{2} + 1 = 2$ 给出单一激波 $s(t) = \frac{t}{2} + 1$：
   $$u(t, x) = \begin{cases}
   1, & x < \frac{t}{2} + 1, \\
   0, & x > \frac{t}{2} + 1.
   \end{cases}$$

**第三步：逐条检验全部激波上的 Rankine–Hugoniot 条件（$\dot{s} = \frac{u_\ell + u_r}{2}$）与 Lax 熵条件（$u_\ell > \dot{s} > u_r$）。**
- $s_1(t) = \frac{t}{2} - 1$（$0 < t < 2$）：$u_\ell = 1,\ u_r = 0$，$\dot{s}_1 = \frac{1}{2} = \frac{1 + 0}{2}$，且 $1 > \frac{1}{2} > 0$；
- $s_2(t) = t + 1$（$0 < t < 1$）：$u_\ell = 2,\ u_r = 0$，$\dot{s}_2 = 1 = \frac{2 + 0}{2}$，且 $2 > 1 > 0$；
- $s_2(t) = 2\sqrt{t}$（$1 < t < 6 + 4\sqrt{2}$）：$u_\ell = \frac{2\sqrt{t}}{t} = \frac{2}{\sqrt{t}},\ u_r = 0$，$\dot{s}_2 = \frac{1}{\sqrt{t}} = \frac{u_\ell + u_r}{2}$，且 $\frac{2}{\sqrt{t}} > \frac{1}{\sqrt{t}} > 0$；
- $s_1(t) = t - \sqrt{2t}$（$2 < t < 6 + 4\sqrt{2}$）：$u_\ell = 1,\ u_r = \frac{t - \sqrt{2t}}{t} = 1 - \sqrt{\frac{2}{t}}$，$\dot{s}_1 = 1 - \frac{1}{\sqrt{2t}} = \frac{u_\ell + u_r}{2}$，且 $1 > 1 - \frac{1}{\sqrt{2t}} > 1 - \sqrt{\frac{2}{t}}$；
- $s(t) = \frac{t}{2} + 1$（$t > 6 + 4\sqrt{2}$）：$u_\ell = 1,\ u_r = 0$，$\dot{s} = \frac{1}{2} = \frac{1 + 0}{2}$，且 $1 > \frac{1}{2} > 0$。

所有激波段均严格满足 Rankine–Hugoniot 条件与 Lax 熵条件（在 $x = 0$ 与 $x = 2t$ 的稀疏波边缘 $u$ 连续，无激波）。$\square$

---

# 7.6 黏性解（Viscosity Solutions）

## 1. 动机：为什么不能分部积分，以及如何用极值原理把导数移到测试函数上

回到更一般的哈密顿–雅可比方程
$$u_t + H(\nabla u, x) = F(t, x), \qquad u(0, x) = g(x).$$
与守恒律不同，这里 $H(\nabla u, x)$ 对 $\nabla u$ 非线性且**不是散度形式**，根本无法通过分部积分把导数转移到测试函数上。

破解思路来自物理上的**消失黏性法（vanishing viscosity）**：在方程右端加上微小的扩散（黏性）项 $\varepsilon\Delta u^\varepsilon$（$\varepsilon > 0$）：
$$u_t^\varepsilon + H(\nabla u^\varepsilon, x) = \varepsilon\Delta u^\varepsilon + F(t, x), \qquad u^\varepsilon(0, x) = g(x).$$
这是一类二阶半线性抛物方程，存在光滑解 $u^\varepsilon$。当 $\varepsilon \to 0^+$ 时，通常可以指望 $u^\varepsilon$ 在紧集上一致收敛到某个连续函数 $u$，但导数 $\nabla u^\varepsilon, u_t^\varepsilon$ 会失去控制（对应守恒律出现跳跃）。怎样在**完全不求 $u$ 的导数**的前提下刻画极限函数 $u$？

**核心妙招——用极值原理代替分部积分，把导数转移给光滑测试函数 $v$！**
设 $u^\varepsilon \to u$ 在紧集上一致收敛。任取光滑函数 $v \in C^\infty((0, \infty)\times\mathbb{R}^d)$，假设 $u - v$ 在内点 $(t_0, x_0)$ 处取得**严格局部最大值**（几何上即把 $v$ 平移后从上方紧贴在 $u$ 的图像上，仅在 $(t_0, x_0)$ 一点相切）。

1. **逼近最大值点**：对充分小的半径 $r > 0$，$(u - v)(t_0, x_0) > \max_{\partial B_r(t_0, x_0)}(u - v)$。由 $u^\varepsilon \to u$ 在闭球 $\overline{B_r(t_0, x_0)}$ 上一致收敛，当 $\varepsilon$ 充分小时仍有 $(u^\varepsilon - v)(t_0, x_0) > \max_{\partial B_r(t_0, x_0)}(u^\varepsilon - v)$，故 $u^\varepsilon - v$ 在球内部某点 $(t_\varepsilon, x_\varepsilon) \in B_r(t_0, x_0)$ 取到局部最大值。令 $r \to 0$ 可选出 $(t_\varepsilon, x_\varepsilon) \to (t_0, x_0)$。
2. **用一阶与二阶极值条件转移导数**：因 $u^\varepsilon - v$ 光滑且在 $(t_\varepsilon, x_\varepsilon)$ 处取局部最大值，微积分极值条件立得
   $$\partial_t u^\varepsilon = \partial_t v, \qquad \nabla u^\varepsilon = \nabla v, \qquad \Delta u^\varepsilon \le \Delta v \qquad (\text{于 }(t_\varepsilon, x_\varepsilon)).$$
   代入黏性方程得
   $$v_t(t_\varepsilon, x_\varepsilon) + H\bigl(\nabla v(t_\varepsilon, x_\varepsilon), x_\varepsilon\bigr) = \varepsilon\Delta u^\varepsilon(t_\varepsilon, x_\varepsilon) + F(t_\varepsilon, x_\varepsilon) \le \varepsilon\Delta v(t_\varepsilon, x_\varepsilon) + F(t_\varepsilon, x_\varepsilon).$$
   令 $\varepsilon \to 0^+$，由 $v \in C^\infty$ 与 $H, F$ 连续，右侧 $\varepsilon\Delta v \to 0$，得到只含 $v$ 的导数的不等式：
   $$v_t(t_0, x_0) + H\bigl(\nabla v(t_0, x_0), x_0\bigr) \le F(t_0, x_0).$$
3. **去掉“严格”二字**：若 $u - v$ 仅在 $(t_0, x_0)$ 处取得（未必严格的）局部最大值，对任意 $\delta > 0$ 令 $\widetilde{v}(t, x) := v(t, x) + \delta\bigl(|x - x_0|^2 + (t - t_0)^2\bigr)$，则 $u - \widetilde{v}$ 在 $(t_0, x_0)$ 处取得严格局部最大值，而 $\widetilde{v}_t = v_t$、$\nabla\widetilde{v} = \nabla v$ 于 $(t_0, x_0)$，故上述不等式仍成立。
4. **对称情形**：若 $u - v$ 在 $(t_0, x_0)$ 处取得局部最小值，则 $\Delta u^\varepsilon \ge \Delta v$，完全同理推出反向不等式 $v_t(t_0, x_0) + H(\nabla v(t_0, x_0), x_0) \ge F(t_0, x_0)$。

把这两条内蕴不等式直接提升为定义（以后所有证明均只依据该定义，不再依赖 $u^\varepsilon$）：

**定义 7.1（黏性解）**：设 $H, F$ 连续。定义在 $[0, \infty)\times\mathbb{R}^d$（或在 $[0, T]\times\mathbb{R}^d$）上的有界一致连续函数 $u$（满足初值 $u(0, x) = g(x)$）称为方程 $u_t + H(\nabla u, x) = F(t, x)$ 的**黏性解（viscosity solution）**，如果对任意光滑函数 $v \in C^\infty((0, \infty)\times\mathbb{R}^d)$（相应地 $(0, T)\times\mathbb{R}^d$）：
1. 若 $u - v$ 在点 $(t_0, x_0)$ 处取得局部最大值，则 $v_t(t_0, x_0) + H(\nabla v(t_0, x_0), x_0) \le F(t_0, x_0)$；
2. 若 $u - v$ 在点 $(t_0, x_0)$ 处取得局部最小值，则 $v_t(t_0, x_0) + H(\nabla v(t_0, x_0), x_0) \ge F(t_0, x_0)$。

## 2. 相容性：黏性解与经典解、变分解的一致性

显而易见，任何有界一致连续的 $C^1$ 经典解自动是黏性解（在 $u - v$ 的局部极值点处 $v_t = u_t,\ \nabla v = \nabla u$，两个不等式以等号成立）。反过来，黏性解在任何可微点也必满足原方程。为此先补证一条纯微积分引理（用 $C^1$ 函数紧贴可微函数）：

**引理 7.14（$C^1$ 函数接触引理）**：设连续函数 $u: \mathbb{R}^m \to \mathbb{R}$ 在点 $z_0$ 处可微。则存在 $v \in C^1(\mathbb{R}^m)$ 使得 $v(z_0) = u(z_0)$，且 $u - v$ 在 $z_0$ 处取得严格局部最大值。

**证明**（补齐原讲义略去的 Evans 证明）：平移并减去一阶线性部分，不妨设 $z_0 = 0$ 且 $u(0) = 0,\ Du(0) = 0$。于是可写 $u(z) = |z|\rho_1(z)$，其中 $\rho_1: \mathbb{R}^m \to \mathbb{R}$ 连续且 $\rho_1(0) = 0$。定义单调不减的连续函数 $\rho_2(r) := \max_{|z|\le r}|\rho_1(z)|$（$r \ge 0$，$\rho_2(0) = 0$）。若直接取 $|z|\rho_2(|z|)$，因 $\rho_2$ 未必可微会失去 $C^1$ 光滑性；把 $\rho_2$ 改写成从 $|z|$ 积到 $2|z|$ 的积分即可自动光滑化且保持大于等于 $|z|\rho_2(|z|)$：
$$v(z) := \int_{|z|}^{2|z|} \rho_2(r)\,dr + |z|^2.$$
因 $0 \le v(z) \le |z|\rho_2(2|z|) + |z|^2$，有 $v(0) = 0$ 且 $Dv(0) = 0$；对 $z \ne 0$，$Dv(z) = \frac{2z}{|z|}\rho_2(2|z|) - \frac{z}{|z|}\rho_2(|z|) + 2z \to 0$（$z \to 0$），故 $v \in C^1(\mathbb{R}^m)$。又对一切 $z \ne 0$，由 $\rho_2$ 单调不减有 $\int_{|z|}^{2|z|}\rho_2(r)\,dr \ge |z|\rho_2(|z|) \ge |z|\rho_1(z) = u(z)$，故 $u(z) - v(z) \le -|z|^2 < 0 = u(0) - v(0)$。$\square$

**定理 7.13（黏性解与经典解的相容性）**：若 $u$ 是方程 $u_t + H(\nabla u, x) = F(t, x)$ 的黏性解，且在点 $(t_0, x_0) \in (0, \infty)\times\mathbb{R}^d$ 处可微，则在该点满足 $u_t(t_0, x_0) + H(\nabla u(t_0, x_0), x_0) = F(t_0, x_0)$。

**证明**：对 $u$ 在 $(t_0, x_0)$ 处应用 $C^1$ 函数接触引理（引理 7.14），得 $v \in C^1$ 使 $u - v$ 在 $(t_0, x_0)$ 处取得严格局部最大值（注意 $u - v$ 在该点可微，故 $u_t = v_t$、$\nabla u = \nabla v$ 于 $(t_0, x_0)$）。因黏性解定义（定义 7.1）要求 $C^\infty$ 测试函数，作标准磨光 $v^\varepsilon := \eta_\varepsilon * v \in C^\infty$，则在 $(t_0, x_0)$ 附近一致地有 $v^\varepsilon \to v,\ v_t^\varepsilon \to v_t,\ \nabla v^\varepsilon \to \nabla v$。与本节开头完全相同的严格局部最大值论证给出局部最大值点 $(t_\varepsilon, x_\varepsilon) \to (t_0, x_0)$ 使 $u - v^\varepsilon$ 取局部最大。由黏性解定义（修正原讲义遗漏 $\nabla v^\varepsilon$ 上标的笔误）：
$$v_t^\varepsilon(t_\varepsilon, x_\varepsilon) + H\bigl(\nabla v^\varepsilon(t_\varepsilon, x_\varepsilon), x_\varepsilon\bigr) \le F(t_\varepsilon, x_\varepsilon).$$
令 $\varepsilon \to 0^+$ 得 $v_t(t_0, x_0) + H(\nabla v(t_0, x_0), x_0) \le F(t_0, x_0)$，代入 $v_t = u_t,\ \nabla v = \nabla u$ 即得“$\le$”。对 $-u$ 重复 $C^1$ 函数接触引理（引理 7.14，得到 $u - v$ 严格局部最小），同理得“$\ge$”。$\square$

**命题 7.15（变分公式给出黏性解）**：在带源项 Lipschitz 性条件（引理 7.9：$H = H(p)$ 凸且超线性增长，$F$ 连续有界且空间一致 Lipschitz，$g$ 有界 Lipschitz）下，§7.4.2 的变分公式给出的函数 $u$ 是方程 $u_t + H(\nabla u) = F(t, x)$ 的黏性解。

**证明**（思路与定理 7.10 完全同源——把原处无法对 $u$ 求导的差商，借 $u - v$ 的局部极值不等式换成光滑测试函数 $v$ 的差商；修正原讲义 $x = x_0 \pm qh$ 符号矛盾与未证 $q_h$ 有界的问题）：由 $g$ 有界与变分解的 Lipschitz 连续性（引理 7.9 给出 $|u(t, x) - g(x)| \le C_T T$），$u$ 在 $[0, T]\times\mathbb{R}^d$ 上有界且一致连续，且 $u(0, \cdot) = g$。任取 $v \in C^\infty((0, \infty)\times\mathbb{R}^d)$：
1. **设 $u - v$ 在 $(t_0, x_0)$ 处取得局部最大值**：对任意 $q \in \mathbb{R}^d$ 与充分小的 $h > 0$，取点 $(t_0 - h, x_0 - qh)$（接近 $(t_0, x_0)$），有 $u(t_0, x_0) - v(t_0, x_0) \ge u(t_0 - h, x_0 - qh) - v(t_0 - h, x_0 - qh)$。结合动态规划原理（引理 7.8）与匀速直线 $w(r) = x_0 - (t_0 - r)q$：
   $$v(t_0, x_0) - v(t_0 - h, x_0 - qh) \le u(t_0, x_0) - u(t_0 - h, x_0 - qh) \le A_{x_0 - qh, x_0}^{t_0 - h, t_0} \le h L(q) + h F(t_0, x_0) + o(h).$$
   左端按 $v$ 光滑展开为 $h v_t(t_0, x_0) + h q\cdot\nabla v(t_0, x_0) + o(h)$，两边除以 $h$ 令 $h \to 0^+$ 得 $v_t(t_0, x_0) + q\cdot\nabla v(t_0, x_0) - L(q) \le F(t_0, x_0)$（$\forall q \in \mathbb{R}^d$），对 $q$ 取上确界立得 $v_t(t_0, x_0) + H(\nabla v(t_0, x_0)) \le F(t_0, x_0)$。
2. **设 $u - v$ 在 $(t_0, x_0)$ 处取得局部最小值**：与带源项变分解满足 PDE 的证明（定理 7.10 第 2 步）完全相同，对充分小的 $h > 0$ 取 $[t_0 - h, t_0]$ 上满足 $w_h(t_0) = x_0$ 的近极小化曲线 $w_h$（起点记为 $x_0 - q_h h$），使
   $$u(t_0 - h, x_0 - q_h h) + \int_{t_0-h}^{t_0} \bigl[L(\dot{w}_h(r)) + F(r, w_h(r))\bigr]\,dr \le u(t_0, x_0) + h^2.$$
   由该步已证的先验界（定理 7.10），$\int_{t_0-h}^{t_0}|\dot{w}_h|\,dr \le Rh$，从而 $|q_h| \le R$ 一致有界且 $|w_h(r) - x_0| \le Rh \to 0$。于是当 $h$ 充分小时 $(t_0 - h, x_0 - q_h h)$ 落在局部最小值邻域内，给出 $u(t_0, x_0) - u(t_0 - h, x_0 - q_h h) \le v(t_0, x_0) - v(t_0 - h, x_0 - q_h h)$。配合 Jensen 不等式与 $F$ 的连续性：
   $$h L(q_h) + h F(t_0, x_0) + o(h) - h^2 \le u(t_0, x_0) - u(t_0 - h, x_0 - q_h h) \le h v_t(t_0, x_0) + h q_h\cdot\nabla v(t_0, x_0) + o(h).$$
   两边除以 $h$，移项并利用 $q_h\cdot\nabla v - L(q_h) \le H(\nabla v)$ 得 $F(t_0, x_0) + o(1) \le v_t(t_0, x_0) + H(\nabla v(t_0, x_0))$；令 $h \to 0^+$ 即证。$\square$

## 3. 黏性解的唯一性：变量加倍法（Doubling of Variables）

在进入唯一性证明前，先补一条短小引理：若考虑有限时间区间 $[0, T]\times\mathbb{R}^d$ 上的黏性解，当局部极值落在终端时刻 $t_0 = T$ 时，黏性不等式依然成立：

**辅助引理（终端时刻的极值；Evans §10.2 引理）**：设 $u$ 是 $[0, T]\times\mathbb{R}^d$ 上的黏性解，$v \in C^\infty((0, T]\times\mathbb{R}^d)$。若 $u - v$ 在 $(T, x_0)$ 处取得局部最大值（或最小值），则 $v_t(T, x_0) + H(\nabla v(T, x_0), x_0) \le F(T, x_0)$（或 $\ge F(T, x_0)$）仍成立。

**证明**：对最大值情形，不妨设 $(T, x_0)$ 为严格局部最大值点。取惩罚函数 $\widetilde{v}(t, x) := v(t, x) + \frac{\delta}{T - t}$（$\delta > 0$，$t < T$）。当 $t \to T^-$ 时 $u - \widetilde{v} \to -\infty$，故当 $\delta$ 充分小时 $u - \widetilde{v}$ 在内点 $(t_\delta, x_\delta)$（$0 < t_\delta < T$）取到局部最大值且 $(t_\delta, x_\delta) \to (T, x_0)$。由黏性解定义（定义 7.1），
$$v_t(t_\delta, x_\delta) + \frac{\delta}{(T - t_\delta)^2} + H\bigl(\nabla v(t_\delta, x_\delta), x_\delta\bigr) \le F(t_\delta, x_\delta).$$
丢去正项 $\frac{\delta}{(T - t_\delta)^2}$ 再令 $\delta \to 0^+$ 即证；最小值情形改取 $v - \frac{\delta}{T - t}$ 同理。$\square$

**定理 7.16（黏性解的唯一性）**：设 $F$ 在 $[0, T]\times\mathbb{R}^d$ 上一致连续，且 $H(p, x)$ 满足 Lipschitz 型条件
$$|H(p, x) - H(q, x)| \le K|p - q|, \qquad |H(p, x) - H(p, y)| \le K|x - y|\bigl(1 + |p|\bigr)$$
（$\forall p, q, x, y \in \mathbb{R}^d$）。则初值问题 $u_t + H(\nabla u, x) = F(t, x),\ u(0, x) = g(x)$ 在 $[0, T]\times\mathbb{R}^d$ 上至多有一个黏性解。

**核心想法（变量加倍法与三个惩罚项各自的用途）**：反设两个黏性解 $u, \widetilde{u}$ 满足 $\sigma := \sup_{[0, T]\times\mathbb{R}^d}(u - \widetilde{u}) > 0$。因为 $u$ 与 $\widetilde{u}$ 都未必可微，不能直接对 $u - \widetilde{u}$ 求导，而必须让 $u$ 与一个**光滑函数**相切、同时让 $\widetilde{u}$ 也与一个**光滑函数**相切！为此把变量 $(t, x)$ 加倍为 $(t, x)$ 与 $(s, y)$，考察辅助函数
$$\Phi(t, s, x, y) := u(t, x) - \widetilde{u}(s, y) - \lambda(t + s) - \frac{1}{\varepsilon^2}\bigl(|x - y|^2 + (t - s)^2\bigr) - \varepsilon\bigl(|x|^2 + |y|^2\bigr)$$
（修正原讲义遗漏 $\widetilde{u}$ 波浪号的笔误），其中三个惩罚项各司其职：
- **$-\frac{1}{\varepsilon^2}(|x - y|^2 + (t - s)^2)$**：迫使最大值点满足 $(t_0, x_0) \approx (s_0, y_0)$，同时固定 $(s_0, y_0)$ 时它变成关于 $(t, x)$ 的光滑测试函数（反之亦然）；
- **$-\varepsilon(|x|^2 + |y|^2)$**：空间 $\mathbb{R}^d$ 无界，加上它在无穷远处趋于 $-\infty$，保证 $\Phi$ 必在有限点取到全局最大值；
- **$-\lambda(t + s)$**：把两个黏性不等式相减时，对称的时间导数项 $\frac{2(t_0 - s_0)}{\varepsilon^2}$ 恰好抵消，正好留下 **$2\lambda > 0$** 导出矛盾 $2\lambda \le 0$！

**证明**（修正原讲义 $\nabla_x v$ 符号笔误与固定 $\lambda$ 后令 $\varepsilon \to 0^+$ 的次序）：
先固定充分小的 $\lambda \in (0, 1)$（例如 $\lambda < \frac{\sigma}{8T}$），再对充分小的 $\varepsilon \in (0, 1)$ 考察 $\Phi$。因 $u, \widetilde{u}$ 有界而 $-\varepsilon(|x|^2 + |y|^2) \to -\infty$，$\Phi$ 在 $[0, T]^2\times\mathbb{R}^{2d}$ 上必在某点 $(t_0, s_0, x_0, y_0)$ 取到全局最大值。且对充分小的 $\varepsilon$ 有
$$\Phi(t_0, s_0, x_0, y_0) \ge \sup_{[0, T]\times\mathbb{R}^d}\Phi(t, t, x, x) = \sup_{[0, T]\times\mathbb{R}^d}\bigl(u(t, x) - \widetilde{u}(t, x) - 2\lambda t - 2\varepsilon|x|^2\bigr) \ge \frac{\sigma}{2} > 0.$$

**第一步：估计最大值点 $(t_0, s_0, x_0, y_0)$ 的渐近性质（$\lambda$ 固定，$\varepsilon \to 0^+$）。**
1. **粗估计**：由 $\Phi(t_0, s_0, x_0, y_0) \ge \Phi(0, 0, 0, 0)$ 与 $u, \widetilde{u}$ 有界，立得
   $$\frac{1}{\varepsilon^2}\bigl(|x_0 - y_0|^2 + (t_0 - s_0)^2\bigr) + \varepsilon\bigl(|x_0|^2 + |y_0|^2\bigr) \le u(t_0, x_0) - \widetilde{u}(s_0, y_0) - u(0, 0) + \widetilde{u}(0, 0) = O(1).$$
   由此立刻读出：$|x_0 - y_0|,\ |t_0 - s_0| = O(\varepsilon)$；且 $|x_0| + |y_0| = O(\varepsilon^{-1/2})$，从而 $\varepsilon(|x_0| + |y_0|) = O(\varepsilon^{1/2}) \to 0$。
2. **精估计（为何要把 $O(\varepsilon)$ 磨精到 $o(\varepsilon)$？）**：后文套用 $H$ 的空间 Lipschitz 条件会出现 $\frac{|x_0 - y_0|^2}{\varepsilon^2}$，粗估计 $O(\varepsilon)$ 只够给有界、不够让它趋于 $0$，因此必须利用 $\Phi(t_0, s_0, x_0, y_0) \ge \Phi(t_0, t_0, x_0, x_0)$ 进一步磨精。移项整理（注意 $|x_0|^2 - |y_0|^2 = (x_0 + y_0)\cdot(x_0 - y_0)$）：
   $$\frac{1}{\varepsilon^2}\bigl(|x_0 - y_0|^2 + (t_0 - s_0)^2\bigr) \le \bigl[\widetilde{u}(t_0, x_0) - \widetilde{u}(s_0, y_0)\bigr] + \lambda(t_0 - s_0) + \varepsilon(x_0 + y_0)\cdot(x_0 - y_0).$$
   由粗估计与 $\widetilde{u}$ 的一致连续性，当 $\varepsilon \to 0^+$ 时右端三项全部趋于 $0$，于是改进为
   $$|x_0 - y_0| = o(\varepsilon), \qquad |t_0 - s_0| = o(\varepsilon).$$
3. **远离初值边界（$t_0, s_0 \ge \mu > 0$）**：记 $\omega, \widetilde{\omega}$ 分别为 $u, \widetilde{u}$ 的连续模（$\lim_{r\to 0^+}\omega(r) = \lim_{r\to 0^+}\widetilde{\omega}(r) = 0$）。由 $\frac{\sigma}{2} \le \Phi(t_0, s_0, x_0, y_0) \le u(t_0, x_0) - \widetilde{u}(s_0, y_0)$ 与初值相同 $u(0, x_0) = \widetilde{u}(0, x_0)$：
   $$\begin{aligned}
   \frac{\sigma}{2} &\le \bigl[u(t_0, x_0) - u(0, x_0)\bigr] + \bigl[\widetilde{u}(0, x_0) - \widetilde{u}(t_0, x_0)\bigr] + \bigl[\widetilde{u}(t_0, x_0) - \widetilde{u}(s_0, y_0)\bigr] \\
   &\le \omega(t_0) + \widetilde{\omega}(t_0) + \widetilde{\omega}\bigl(|t_0 - s_0| + |x_0 - y_0|\bigr).
   \end{aligned}$$
   当 $\varepsilon$ 充分小时末项 $\le \frac{\sigma}{4}$，故 $\omega(t_0) + \widetilde{\omega}(t_0) \ge \frac{\sigma}{4}$，从而存在与 $\varepsilon$ 无关的 $\mu > 0$ 使 $t_0 \ge \mu > 0$；对称地 $s_0 \ge \mu > 0$。

**第二步：分别套用黏性解不等式并相减导出矛盾。**
因为 $t_0, s_0 \in [\mu, T]$ 均严格远离初值面 $t = 0$（即便落在 $T$ 上，辅助引理保证黏性不等式仍成立）：
- 固定 $(s_0, y_0)$，函数 $(t, x) \mapsto \Phi(t, s_0, x, y_0) = u(t, x) - v(t, x)$ 在 $(t_0, x_0)$ 处取最大值，其中光滑测试函数为
  $$v(t, x) := \widetilde{u}(s_0, y_0) + \lambda(t + s_0) + \frac{1}{\varepsilon^2}\bigl(|x - y_0|^2 + (t - s_0)^2\bigr) + \varepsilon\bigl(|x|^2 + |y_0|^2\bigr).$$
  直接求导得 $v_t(t_0, x_0) = \lambda + \frac{2(t_0 - s_0)}{\varepsilon^2}$ 与 $p := \nabla_x v(t_0, x_0) = \frac{2(x_0 - y_0)}{\varepsilon^2} + 2\varepsilon x_0$（修正原讲义误写为 $-2\varepsilon x_0$ 的符号错误）。由 $u$ 是黏性解，有
  $$\lambda + \frac{2(t_0 - s_0)}{\varepsilon^2} + H(p, x_0) \le F(t_0, x_0).$$
- 固定 $(t_0, x_0)$，函数 $(s, y) \mapsto -\Phi(t_0, s, x_0, y) = \widetilde{u}(s, y) - \widetilde{v}(s, y)$ 在 $(s_0, y_0)$ 处取最小值，其中光滑测试函数为
  $$\widetilde{v}(s, y) := u(t_0, x_0) - \lambda(t_0 + s) - \frac{1}{\varepsilon^2}\bigl(|x_0 - y|^2 + (t_0 - s)^2\bigr) - \varepsilon\bigl(|x_0|^2 + |y|^2\bigr).$$
  直接求导得 $\widetilde{v}_s(s_0, y_0) = -\lambda + \frac{2(t_0 - s_0)}{\varepsilon^2}$ 与 $q := \nabla_y\widetilde{v}(s_0, y_0) = \frac{2(x_0 - y_0)}{\varepsilon^2} - 2\varepsilon y_0$。由 $\widetilde{u}$ 是黏性解，有
  $$-\lambda + \frac{2(t_0 - s_0)}{\varepsilon^2} + H(q, y_0) \ge F(s_0, y_0).$$

两式相减，注意 $p - q = 2\varepsilon(x_0 + y_0)$ 且 $|q| \le \frac{2|x_0 - y_0|}{\varepsilon^2} + 2\varepsilon|y_0|$，套用 $H$ 的两个条件：
$$\begin{aligned}
2\lambda &\le \bigl[F(t_0, x_0) - F(s_0, y_0)\bigr] + \bigl[H(q, y_0) - H(q, x_0)\bigr] + \bigl[H(q, x_0) - H(p, x_0)\bigr] \\
&\le \bigl|F(t_0, x_0) - F(s_0, y_0)\bigr| + K|x_0 - y_0|\!\left(1 + \frac{2|x_0 - y_0|}{\varepsilon^2} + 2\varepsilon|y_0|\right) + 2K\varepsilon\bigl(|x_0| + |y_0|\bigr).
\end{aligned}$$
保持 $\lambda > 0$ 固定，令 $\varepsilon \to 0^+$：由第一步的估计 $|x_0 - y_0|, |t_0 - s_0| = o(\varepsilon)$、$\varepsilon(|x_0| + |y_0|) = O(\varepsilon^{1/2})$ 以及 $F$ 的一致连续性，右端每一项均趋于 $0$，于是得到 $2\lambda \le 0$，与 $\lambda > 0$ 矛盾！故 $u \le \widetilde{u}$；对称地 $\widetilde{u} \le u$，唯一性证毕。$\square$

---

## 全章回顾：§7.1–7.6 逻辑脉络总图

1. **§7.1–7.3（经典结构与凸对偶）**：对哈密顿–雅可比方程求空间导数并用特征线法导出哈密顿方程（及能量守恒命题 7.1）；另一方面，它与拉格朗日作用量的欧拉–拉格朗日方程通过勒让德变换 $H = L^*, L = H^*$（引理 7.3、命题 7.2）完全等价。
2. **§7.4（变分公式与半凹正则化）**：沿特征线 $\dot{z} = L(\dot{\eta})$ 引出全局变分公式（无源情形化为 Hopf–Lax 公式引理 7.4），经由“动态规划 $\to$ Lipschitz 连续性 $\to$ 可微点满足 PDE”三部曲（引理 7.5–7.9、定理 7.7 & 7.10）建立几乎处处解；在 $H$ 一致凸时由定量对偶（引理 7.12）推出半凹性（定理 7.11）。
3. **§7.5（守恒律的积分解）**：利用散度形式乘测试函数分部积分定义弱解，在间断曲线两侧套二维散度定理导出 Rankine–Hugoniot 跳跃条件 $\llbracket H(u)\rrbracket = \dot{s}\llbracket u\rrbracket$（Burgers 方程给出激波速度 $\dot{s} = \frac{u_\ell + u_r}{2}$）。
4. **§7.6（黏性解的完整框架）**：从消失黏性极限提炼出基于极值原理的黏性解定义（定义 7.1），依次验证与经典解的相容性（引理 7.14、定理 7.13）、变分公式给出的正是黏性解（命题 7.15），最终以变量加倍法证明全局唯一性（定理 7.16）。
