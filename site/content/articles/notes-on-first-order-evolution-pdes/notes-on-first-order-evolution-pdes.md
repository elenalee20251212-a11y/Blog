---
title: notes-on-first-order-evolution-pdes
date: 2026-12-30
category: miscellaneous/inbox/unclassified
---
# 偏微分方程讲义（第六章 §6.1–6.5）：一阶演化型（二阶抛物型）偏微分方程

**预设读者基础与定位**：本文衔接第四章 §4.8（Sobolev 空间 $H^1(\Omega), H_0^1(\Omega)$、Poincaré 不等式与 Hilbert 空间的弱序列紧性）和第五章（Gronwall 不等式），对 Banach 空间、对偶空间与 Riesz 表示定理有一定了解。全文完整覆盖原讲义 §6.1–6.5 的全部定义、引理、命题、定理与例子，并修正原讲义中的多处记号错误与证明缺口（参考 Evans §5.9.2、§7.1 与 §9.2.1）。

---

## 导言：把抛物型 PDE 看作函数空间中的一阶演化 ODE

本章研究有界区域 $\Omega \subset \mathbb{R}^d$ 上散度形式的二阶抛物型初边值问题：
$$\begin{cases}
u_t + Lu = f(t, x), & (t, x) \in \Omega_T := (0, T] \times \Omega, \\
u(t, x) = 0, & t \in (0, T],\ x \in \partial\Omega, \\
u(0, x) = g(x), & x \in \Omega,
\end{cases}$$
其中 $L$ 是依赖时间的一般二阶一致椭圆算子（当 $L = -\Delta$ 时即标准热方程）。（物理背景：它刻画热传导或化学物质浓度随时间的演化——二阶项对应扩散、一阶项对应输运、零阶项对应生成或耗散；这提供背景感，下文全部理论完全建立在椭圆算子能量下界与泛函分析结构之上。）

**全章核心思路（从线性到非线性的两步建构）**：
1. **换视角——把 $u(t, x)$ 看作取值于函数空间的曲线 $\overline{u}: [0, T] \to H_0^1(\Omega)$（§6.1–6.2）**：零边界条件直接编码在空间 $H_0^1(\Omega)$ 中，方程化为抽象一阶演化方程 $\overline{u}'(t) + L\overline{u}(t) = \overline{f}(t)$。为使弱解对正则性要求尽可能低，时间导数 $\overline{u}'(t)$ 自然落在 $H_0^1(\Omega)$ 的对偶空间 $H^{-1}(\Omega)$ 中；同时证明能量正则性引理（引理 6.1）确保 $\overline{u} \in C([0, T]; L^2(\Omega))$，使初值 $\overline{u}(0) = g$ 有明确意义。
2. **线性理论——Gårding 能量下界 + 有限维 Galerkin 逼近（§6.3–6.4）**：一致椭圆性给出双线性型的 Gårding 不等式（引理 6.3），立刻用 Gronwall 不等式锁定弱解唯一性（定理 6.2）。存在性则采用 **Galerkin 方法**：把无限维 PDE 投影到有限维子空间 $\Omega_m$ 上变成必定有解的线性 ODE 组，建立关于维数 $m$ 一致的能量估计（定理 6.5），最后利用 Hilbert 空间的弱序列紧性取子列过极限（定理 6.6）。
3. **半线性推广——Banach 不动点法（§6.5）**：对带 Lipschitz 非线性项的反应–扩散方程 $u_t + Lu = f(u)$，把刚建好的线性求解器封装成映射 $A: u \mapsto w$（解 $w_t + Lw = f(u)$）。证明时间步长 $T_1$ 充分小时 $A$ 在 $C([0, T_1]; L^2(\Omega))$ 上严格压缩，由 Banach 不动点定理（定理 6.7）得短时解；又因步长 $T_1$ 与初值无关，逐段拼接即得全局存在性与唯一性。

### 本章高频前置工具（干净黑盒）

1. **向量值函数空间 $L^2(0, T; X)$ 与 $C([0, T]; X)$**：设 $X$ 为实 Banach 空间，空间 $L^2(0, T; X)$ 由强可测映射 $\overline{u}: [0, T] \to X$ 组成，配备范数
   $$\|\overline{u}\|_{L^2(0, T; X)} := \left(\int_0^T \|\overline{u}(t)\|_X^2\,dt\right)^{1/2} < \infty$$
   （当 $X$ 是可分 Hilbert 空间时，$L^2(0, T; X)$ 也是可分 Hilbert 空间，从而满足有界列必有弱收敛子列的弱序列紧性，见 §4.8 定理 4.27）。空间 $C([0, T]; X)$ 配备最大范数 $\|\overline{u}\|_{C([0, T]; X)} := \max_{0\le t\le T}\|\overline{u}(t)\|_X$，是 Banach 空间。
2. **向量值时间弱导数**：对 $\overline{u} \in L^1(0, T; X)$，若存在 $\overline{w} \in L^1(0, T; X)$ 使对一切标量测试函数 $\phi \in C_c^\infty(0, T)$ 均有 $\int_0^T \phi'(t)\overline{u}(t)\,dt = -\int_0^T \phi(t)\overline{w}(t)\,dt$，则称 $\overline{w}$ 为 $\overline{u}$ 的时间弱导数，记作 $\overline{u}' = \overline{w}$。
3. **Laplacian 的特征正交基（§6.4 干净黑盒）**：在有界开集 $\Omega$ 上，Dirichlet 特征值问题 $-\Delta w_k = \lambda_k w_k$（$w_k \in H_0^1(\Omega)$）有一组光滑特征函数 $\{w_k\}_{k=1}^\infty$，它**同时是 $L^2(\Omega)$ 的标准正交基，也是 $H_0^1(\Omega)$ 的正交基**（因 $(w_k, w_j)_{H_0^1} = \int_\Omega (w_k w_j + \nabla w_k\cdot\nabla w_j)\,dx = (1 + \lambda_k)(w_k, w_j)_{L^2} = (1 + \lambda_k)\delta_{kj}$）。
4. **前章已备工具**：$H_0^1(\Omega)$ 上的 Poincaré 不等式 $\|u\|_{L^2}^2 \le K\|\nabla u\|_{L^2}^2$（§4.8 定理 4.28）、带参数 Cauchy–Young 不等式 $ab \le \varepsilon a^2 + \frac{1}{4\varepsilon}b^2$，以及 Gronwall 不等式（§5 前置工具 4）。

---

# 6.1 方程设置与一致椭圆性

设 $\Omega \subset \mathbb{R}^d$ 是有界开集，$T > 0$，记 $\Omega_T := (0, T]\times\Omega$。考虑散度形式的二阶空间算子
$$Lu := -\sum_{i, j=1}^d \bigl(a_{ij}(t, x) u_{x_i}\bigr)_{x_j} + \sum_{i=1}^d b_i(t, x) u_{x_i} + c(t, x) u,$$
其中对称性 $a_{ij} = a_{ji}$ 始终成立（修正原讲义零阶项遗漏因子 $u$ 的笔误）。当 $a_{ij} = \delta_{ij}$、$b_i = c = 0$ 时，$Lu = -\Delta u$，方程 $u_t + Lu = f$ 即退化为热方程。

**定义 6.1（一致椭圆性）**：若存在常数 $\theta > 0$，使得对称矩阵 $A(t, x) = (a_{ij}(t, x))$ 在所有 $(t, x) \in \Omega_T$ 处的最小特征值均 $\ge \theta$，即
$$\sum_{i, j=1}^d a_{ij}(t, x)\xi_i\xi_j \ge \theta|\xi|^2, \qquad \forall (t, x) \in \Omega_T,\quad \forall \xi \in \mathbb{R}^d,$$
则称 $L$ 是一致椭圆的（此时称 $\partial_t + L$ 为一致抛物型算子）。

**全文对线性方程的基本假设**：
1. $L$ 是一致椭圆的；
2. 系数一致有界：$a_{ij}, b_i, c \in L^\infty(\Omega_T)$；
3. 源项与初值平方可积：$f \in L^2(\Omega_T)$，$g \in L^2(\Omega)$。

回忆 §4.8 的零边值 Sobolev 空间 $H_0^1(\Omega) := \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^1(\Omega)}}$，配备规范的 $H^1$ 范数（修正原讲义漏开平方根的笔误）：
$$\|h\|_{H_0^1(\Omega)} := \|h\|_{H^1(\Omega)} = \left(\int_\Omega \bigl(|h(x)|^2 + |\nabla h(x)|^2\bigr)\,dx\right)^{1/2}.$$
把解 $u(t, x)$ 看作从时间 $t \in [0, T]$ 映到 $H_0^1(\Omega)$ 的函数，零边界条件 $u|_{\partial\Omega} = 0$ 就自动编码在函数空间之中。

---

# 6.2 弱解的定义与 $H_0^1 \subset L^2 \subset H^{-1}$ 框架

## 1. 弱方程的导出与对偶空间 $H^{-1}(\Omega)$

定义向量值记号 $[\overline{u}(t)](x) := u(t, x)$ 与 $[\overline{f}(t)](x) := f(t, x)$。由 Fubini 定理，
$$f \in L^2(\Omega_T) \Longleftrightarrow \int_0^T \|\overline{f}(t)\|_{L^2(\Omega)}^2\,dt < \infty \Longleftrightarrow \overline{f} \in L^2(0, T; L^2(\Omega)).$$

暂设 $u$ 光滑，任取测试函数 $v \in H_0^1(\Omega)$，将方程 $u_t + Lu = f$ 两边乘以 $v$ 在 $\Omega$ 上积分，对二阶散度项分部积分（边界项因 $v|_{\partial\Omega} = 0$ 消失），得到弱形式：
$$(\overline{u}'(t), v)_{L^2} + B[\overline{u}(t), v; t] = (\overline{f}(t), v)_{L^2},$$
其中依赖时间的双线性型定义为（修正原讲义第一项误写 $u_{x_i}u_{x_j}$ 为 $u_{x_i}v_{x_j}$）：
$$B[u, v; t] := \int_\Omega \left(\sum_{i, j=1}^d a_{ij}(t, x) u_{x_i} v_{x_j} + \sum_{i=1}^d b_i(t, x) u_{x_i} v + c(t, x) u v\right)dx.$$

现在检查这一弱方程在最低正则性下分别要求 $\overline{u}$ 与 $\overline{u}'$ 属于什么空间（先看 $b = c = 0$ 的主部情形即可看清结构）：
- 右端 $(\overline{f}(t), v)_{L^2}$：因 $\overline{f}(t) \in L^2(\Omega)$ 且 $v \in H_0^1(\Omega) \subset L^2(\Omega)$，内积自然有意义；
- 双线性型 $B[\overline{u}(t), v; t]$：由 Cauchy–Schwarz 不等式 $|B[u, v; t]| \le M\|u\|_{H_0^1}\|v\|_{H_0^1}$（见下文引理 6.3），故自然要求 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$；
- 时间导数项 $\int_\Omega \overline{u}'(t) v\,dx$：移项后有
  $$\left|\int_\Omega \overline{u}'(t)v\,dx\right| = \bigl|(\overline{f}(t), v)_{L^2} - B[\overline{u}(t), v; t]\bigr| \le \bigl(\|\overline{f}(t)\|_{L^2} + M\|\overline{u}(t)\|_{H_0^1}\bigr)\|v\|_{H_0^1}.$$
  这说明 $\overline{u}'(t)$ 虽未必落在 $L^2(\Omega)$ 中，但必然作为**有界线性泛函**作用在 $H_0^1(\Omega)$ 上！

记 $H_0^1(\Omega)$ 的连续对偶空间为 $H^{-1}(\Omega) := [H_0^1(\Omega)]^*$，配备对偶范数
$$\|\varphi\|_{H^{-1}(\Omega)} := \sup\bigl\{\langle \varphi, v\rangle : v \in H_0^1(\Omega),\ \|v\|_{H_0^1(\Omega)} \le 1\bigr\}.$$
**重要约定（Gelfand 三元组）**：我们以 $L^2(\Omega)$ 为中心枢轴空间（利用 Riesz 表示将 $L^2(\Omega)$ 与 $[L^2(\Omega)]^*$ 等同），而**不把 $H_0^1(\Omega)$ 与其对偶 $H^{-1}(\Omega)$ 等同**。每个 $w \in L^2(\Omega)$ 通过内积 $v \mapsto (w, v)_{L^2}$ 唯一诱导出 $H^{-1}(\Omega)$ 中的元素，从而形成连续稠密嵌入链
$$H_0^1(\Omega) \subset L^2(\Omega) \subset H^{-1}(\Omega), \qquad \langle w, v\rangle = (w, v)_{L^2} \quad (\forall w \in L^2,\ v \in H_0^1).$$
后文始终用 $\langle\cdot, \cdot\rangle$ 表示 $H^{-1}(\Omega)$ 与 $H_0^1(\Omega)$ 的对偶配对，用 $(\cdot, \cdot)$ 表示 $L^2(\Omega)$ 内积。

**定义 6.2（抛物型方程的弱解）**：称 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$（其时间弱导数满足 $\overline{u}' \in L^2(0, T; H^{-1}(\Omega))$）为原初边值问题的**弱解**，如果：
1. 对每个 $v \in H_0^1(\Omega)$ 与几乎处处的 $t \in [0, T]$，有
   $$\langle \overline{u}'(t), v\rangle + B[\overline{u}(t), v; t] = (\overline{f}(t), v);$$
2. $\overline{u}(0) = g$。

*(关于 $\overline{u}'$ 的含义：因 $\overline{u}(t) \in H_0^1(\Omega) \subset H^{-1}(\Omega)$，时间弱导数 $\overline{u}' \in L^2(0, T; H^{-1}(\Omega))$ 按向量值时间弱导数定义（前置工具 2）在 $X = H^{-1}(\Omega)$ 中定义。)*

## 2. 为什么初值条件 $\overline{u}(0) = g$ 有意义？

一个仅属于 $L^2(0, T; H_0^1(\Omega))$ 的函数只在几乎处处的时刻 $t$ 有定义，单点 $t = 0$ 是零测集，怎么能谈 $\overline{u}(0) = g$？下面的核心引理同时解决了两件大事：**证明 $\overline{u}$ 自动是时间连续的 $L^2$ 曲线**（从而 $\overline{u}(0)$ 有精确定义），并给出弱解能量求导法则 $\frac{d}{dt}\|\overline{u}(t)\|_{L^2}^2 = 2\langle \overline{u}'(t), \overline{u}(t)\rangle$。

**引理 6.1（时间连续性与 $L^2$ 能量求导公式；对应 Evans §5.9.2 定理 3）**：设 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$ 且 $\overline{u}' \in L^2(0, T; H^{-1}(\Omega))$。则：
1. 在修改 $[0, T]$ 上一个零测集后，有 $\overline{u} \in C([0, T]; L^2(\Omega))$；
2. 映射 $t \mapsto \|\overline{u}(t)\|_{L^2}^2$ 绝对连续，且对几乎处处的 $t \in [0, T]$ 有 $\dfrac{d}{dt}\|\overline{u}(t)\|_{L^2}^2 = 2\langle\overline{u}'(t), \overline{u}(t)\rangle$（即对一切 $s, t \in [0, T]$ 有 $\|\overline{u}(t)\|_{L^2}^2 - \|\overline{u}(s)\|_{L^2}^2 = 2\int_s^t \langle\overline{u}'(\tau), \overline{u}(\tau)\rangle\,d\tau$）；
3. 存在仅依赖 $T$ 的常数 $C = C(T)$，使得
   $$\max_{0\le t\le T}\|\overline{u}(t)\|_{L^2(\Omega)} \le C(T)\Bigl(\|\overline{u}\|_{L^2(0, T; H_0^1(\Omega))} + \|\overline{u}'\|_{L^2(0, T; H^{-1}(\Omega))}\Bigr).$$

**证明**：核心想法是用关于时间 $t$ 的标准磨光核将 $\overline{u}$ 光滑化，在光滑函数上对 $\|\cdot\|_{L^2}^2$ 积分，再证磨光列在 $C([0, T]; L^2(\Omega))$ 中一致 Cauchy。

1. **延拓与时间磨光**：先通过关于端点 $0, T$ 的偶反射再乘以光滑截断函数，将 $\overline{u}$ 延拓到略大的区间 $[-\sigma, T + \sigma]$（保持 $L^2_t H_0^1$ 与 $L^2_t H^{-1}$ 范数受原范数控制），取时间磨光 $\overline{u}_\varepsilon := \eta_\varepsilon * \overline{u} \in C^\infty([0, T]; H_0^1(\Omega))$。当 $\varepsilon \to 0^+$ 时，$\overline{u}_\varepsilon \to \overline{u}$ 于 $L^2(0, T; H_0^1(\Omega))$（并沿子列对几乎处处的 $t$ 在 $L^2(\Omega)$ 中收敛），且 $\overline{u}_\varepsilon' \to \overline{u}'$ 于 $L^2(0, T; H^{-1}(\Omega))$。
2. **证明 $\{\overline{u}_\varepsilon\}$ 在 $C([0, T]; L^2(\Omega))$ 中一致 Cauchy**：对任意光滑曲线 $\overline{u}_\varepsilon, \overline{u}_\delta$，有 $\frac{d}{dt}\|\overline{u}_\varepsilon - \overline{u}_\delta\|_{L^2}^2 = 2\langle\overline{u}_\varepsilon' - \overline{u}_\delta', \overline{u}_\varepsilon - \overline{u}_\delta\rangle$。固定一个使 $\overline{u}_\varepsilon(s) \to \overline{u}(s)$ 于 $L^2(\Omega)$ 的时刻 $s \in (0, T)$，从 $s$ 积到任意 $t \in [0, T]$ 并套用 $|\langle\varphi, v\rangle| \le \|\varphi\|_{H^{-1}}\|v\|_{H_0^1} \le \frac{1}{2}\|\varphi\|_{H^{-1}}^2 + \frac{1}{2}\|v\|_{H_0^1}^2$：
   $$\|\overline{u}_\varepsilon(t) - \overline{u}_\delta(t)\|_{L^2}^2 \le \|\overline{u}_\varepsilon(s) - \overline{u}_\delta(s)\|_{L^2}^2 + \int_0^T\Bigl(\|\overline{u}_\varepsilon' - \overline{u}_\delta'\|_{H^{-1}}^2 + \|\overline{u}_\varepsilon - \overline{u}_\delta\|_{H_0^1}^2\Bigr)\,d\tau.$$
   右端与 $t$ 无关且当 $\varepsilon, \delta \to 0^+$ 时趋于 $0$，故 $\{\overline{u}_\varepsilon\}$ 在完备空间 $C([0, T]; L^2(\Omega))$ 中一致收敛到某个连续函数，它与 $\overline{u}$ 几乎处处相等，这就证明了（1）。
3. **过极限得能量求导公式与一致估计**：对单个光滑函数 $\overline{u}_\varepsilon$ 写
   $$\|\overline{u}_\varepsilon(t)\|_{L^2}^2 = \|\overline{u}_\varepsilon(s)\|_{L^2}^2 + 2\int_s^t \langle\overline{u}_\varepsilon'(\tau), \overline{u}_\varepsilon(\tau)\rangle\,d\tau,$$
   令 $\varepsilon \to 0^+$ 即得（2）。最后，由（2）与 Cauchy–Young 不等式，对一切 $s, t \in [0, T]$ 均有
   $$\|\overline{u}(t)\|_{L^2}^2 \le \|\overline{u}(s)\|_{L^2}^2 + \int_0^T \|\overline{u}'(\tau)\|_{H^{-1}}^2\,d\tau + \int_0^T \|\overline{u}(\tau)\|_{H_0^1}^2\,d\tau.$$
   两边关于 $s \in [0, T]$ 取平均（积分后除以 $T$）并利用 $\|\overline{u}(s)\|_{L^2} \le \|\overline{u}(s)\|_{H_0^1}$，立得
   $$\|\overline{u}(t)\|_{L^2}^2 \le \left(1 + \frac{1}{T}\right)\|\overline{u}\|_{L^2(0, T; H_0^1)}^2 + \|\overline{u}'\|_{L^2(0, T; H^{-1})}^2,$$
   对 $t \in [0, T]$ 取最大值再开方即证（3）（可取 $C(T) = \sqrt{1 + 1/T}$）。$\square$

---

# 6.3 双线性型估计与弱解的唯一性

为对弱解做能量估计，先刻画双线性型 $B[u, v; t]$ 的上界（有界性）与下界（Gårding 强制性）：

**引理 6.3（双线性型的有界性与 Gårding 不等式）**：在 §6.1 假设下，存在与 $t$ 无关的常数 $M > 0$ 与 $\beta > 0, \gamma \ge 0$，使得对几乎处处的 $t \in [0, T]$ 与一切 $u, v \in H_0^1(\Omega)$：
1. $|B[u, v; t]| \le M\|u\|_{H_0^1}\|v\|_{H_0^1}$；
2. $B[u, u; t] \ge \beta\|u\|_{H_0^1}^2 - \gamma\|u\|_{L^2}^2$。

**证明**：
1. 记 $\|a\|_\infty := \max_{i,j}\|a_{ij}\|_{L^\infty}$，类似记 $\|b\|_\infty, \|c\|_\infty$。由 Cauchy–Schwarz 不等式与 $\|h\|_{L^2}, \|\nabla h\|_{L^2} \le \|h\|_{H_0^1}$：
   $$|B[u, v; t]| \le d^2\|a\|_\infty\|\nabla u\|_{L^2}\|\nabla v\|_{L^2} + d\|b\|_\infty\|\nabla u\|_{L^2}\|v\|_{L^2} + \|c\|_\infty\|u\|_{L^2}\|v\|_{L^2} \le M\|u\|_{H_0^1}\|v\|_{H_0^1}.$$
2. 对 $B[u, u; t]$，主部由一致椭圆性给出 $\theta\|\nabla u\|_{L^2}^2$；一阶项用带参数 Cauchy–Young 不等式以小系数 $\varepsilon$ 吸收到主部中（修正原讲义漏平方的笔误）：
   $$\begin{aligned}
   B[u, u; t] &\ge \theta\|\nabla u\|_{L^2}^2 - d\|b\|_\infty\|\nabla u\|_{L^2}\|u\|_{L^2} - \|c\|_\infty\|u\|_{L^2}^2 \\
   &\ge (\theta - \varepsilon)\|\nabla u\|_{L^2}^2 - \left(\|c\|_\infty + \frac{d^2\|b\|_\infty^2}{4\varepsilon}\right)\|u\|_{L^2}^2.
   \end{aligned}$$
   取 $\varepsilon = \frac{\theta}{2}$，再用 $\|u\|_{H_0^1}^2 = \|\nabla u\|_{L^2}^2 + \|u\|_{L^2}^2$ 直接配出 $\|u\|_{H_0^1}^2$（无需额外调用 Poincaré 不等式）：
   $$B[u, u; t] \ge \frac{\theta}{2}\|u\|_{H_0^1}^2 - \left(\|c\|_\infty + \frac{d^2\|b\|_\infty^2}{2\theta} + \frac{\theta}{2}\right)\|u\|_{L^2}^2 =: \beta\|u\|_{H_0^1}^2 - \gamma\|u\|_{L^2}^2. \quad \square$$

在利用弱方程证唯一性时，我们需要把**随时间变化的测试函数** $\overline{v}(t)$（特别是 $\overline{v}(s) = \mathbf{1}_{[0, t]}(s)\overline{u}(s)$）代入弱方程并关于时间积分。为什么不能直接说“在定义 6.2 里逐点代入 $v = \overline{v}(t)$”？因为定义 6.2 对每个固定 $v$ 允许有一个零测例外集，而 $\overline{v}(t)$ 可能取遍不可数多个值。借助 $H_0^1(\Omega)$ 的可分性，下面这条命题一次跨过这个技术障碍：

**命题 6.4（时间积分形式的弱方程）**：若 $\overline{u}$ 是弱解，则对一切 $\overline{v} \in L^2(0, T; H_0^1(\Omega))$ 均有
$$\int_0^T \Bigl(\langle\overline{u}'(t), \overline{v}(t)\rangle + B[\overline{u}(t), \overline{v}(t); t]\Bigr)\,dt = \int_0^T (\overline{f}(t), \overline{v}(t))\,dt$$
（修正原讲义右端误将 $\overline{v}(t)$ 写作 $\overline{u}(t)$ 的笔误）。

**证明**：设 $\{w_k\}_{k=1}^\infty$ 是可分 Hilbert 空间 $H_0^1(\Omega)$ 的一组标准正交基。对每个 $w_k$，在定义 6.2 的等式两边乘以任意标量函数 $h_k \in C_c^\infty(0, T)$ 并积分，再按线性性求和，可知上述积分等式对一切有限和 $\overline{v}(t) = \sum_{k=1}^N h_k(t)w_k$ 均成立。

记等式两端之差为线性泛函 $F[\overline{v}]$。由双线性型的有界性（引理 6.3(1)）与关于时间 $t$ 的 Cauchy–Schwarz 不等式，
$$|F[\overline{v}]| \le \Bigl(\|\overline{u}'\|_{L^2(0, T; H^{-1})} + M\|\overline{u}\|_{L^2(0, T; H_0^1)} + \|\overline{f}\|_{L^2(0, T; L^2)}\Bigr)\|\overline{v}\|_{L^2(0, T; H_0^1)},$$
故 $F$ 是 $L^2(0, T; H_0^1(\Omega))$ 上的连续线性泛函（修正原讲义误用静态范数 $\|\cdot\|_{H_0^1(\Omega)}$ 的笔误）。既然 $F$ 在稠密子空间 $\operatorname{span}\{h_k(t)w_k\}$ 上恒为零，故在全空间 $L^2(0, T; H_0^1(\Omega))$ 上恒为零。$\square$

**定理 6.2（弱解的唯一性）**：线性抛物型初边值问题的弱解至多唯一；等价地，当 $f = 0$ 且 $g = 0$ 时，唯一弱解为 $\overline{u} \equiv 0$。

**证明**：由线性性，取两弱解之差即归结为 $f = 0,\ g = 0$ 的情形。在命题 6.4 中对任意固定 $t \in [0, T]$ 取 $\overline{v}(s) := \mathbf{1}_{[0, t]}(s)\overline{u}(s) \in L^2(0, T; H_0^1(\Omega))$，得
$$\int_0^t \langle\overline{u}'(s), \overline{u}(s)\rangle\,ds + \int_0^t B[\overline{u}(s), \overline{u}(s); s]\,ds = 0.$$
由能量求导公式（引理 6.1(2)）及 $\overline{u}(0) = 0$，第一项恰好等于 $\frac{1}{2}\|\overline{u}(t)\|_{L^2}^2$；第二项由 Gårding 不等式（引理 6.3(2)）满足 $B[\overline{u}, \overline{u}; s] \ge -\gamma\|\overline{u}(s)\|_{L^2}^2$。整理得（补回原讲义遗漏的因子 $2$）：
$$\|\overline{u}(t)\|_{L^2}^2 \le 2\gamma\int_0^t \|\overline{u}(s)\|_{L^2}^2\,ds, \qquad \forall t \in [0, T].$$
令 $E(t) := \int_0^t \|\overline{u}(s)\|_{L^2}^2\,ds$，则 $E'(t) \le 2\gamma E(t)$ 且 $E(0) = 0$，由 Gronwall 不等式得 $E(t) \equiv 0$，进而 $\|\overline{u}(t)\|_{L^2} \equiv 0$，即 $\overline{u} \equiv 0$。$\square$

---

# 6.4 线性方程的存在性：Galerkin 逼近

## 1. 有限维投影：把无限维 PDE 化为线性 ODE 组

如何从无到有构造一个弱解？**Galerkin 方法**的思路与数值分析中的有限元 / 谱方法完全一致：把无限维空间 $H_0^1(\Omega)$ 截断成一串递增的有限维子空间 $\Omega_m$，在每个 $\Omega_m$ 上求解投影后的有限维线性常微分方程组得到逼近解 $\overline{u}_m$，再让 $m \to \infty$ 提取弱极限。

为此，选取 $-\Delta$ 的 Dirichlet 特征函数列 $\{w_k\}_{k=1}^\infty$（前置工具 3），它**同时是 $L^2(\Omega)$ 的标准正交基，也是 $H_0^1(\Omega)$ 的正交基**。（这一双正交选择非常关键：它不仅使下面的 ODE 质量矩阵化为单位阵，更保证了 $L^2$-正交投影与 $H_0^1$-正交投影重合，是后文估计 $\|\overline{u}_m'\|_{H^{-1}}$ 严格成立的前提！）

记 $\Omega_m := \operatorname{span}\{w_1, \dots, w_m\}$。对每个 $m \ge 1$，寻找形如
$$\overline{u}_m(t) = \sum_{k=1}^m d_m^k(t) w_k$$
的函数，要求它满足弱方程在 $\Omega_m$ 上的投影及初始投影条件：
$$\begin{cases}
(\overline{u}_m'(t), w_j) + B[\overline{u}_m(t), w_j; t] = (\overline{f}(t), w_j), & 1 \le j \le m,\ \text{a.e. } t \in [0, T], \\
d_m^j(0) = (g, w_j), & 1 \le j \le m
\end{cases}$$
（即 $\overline{u}_m(0) = \pi_{\Omega_m} g$ 是 $g$ 在 $\Omega_m$ 上的 $L^2$ 正交投影）。

代入 $\overline{u}_m(t) = \sum_{k=1}^m d_m^k(t)w_k$ 并记向量 $\overline{d}(t) = (d_m^1(t), \dots, d_m^m(t))^{\mathsf{T}}$、矩阵 $B_{jk}(t) := B[w_k, w_j; t]$、右端 $F_j(t) := (\overline{f}(t), w_j)$：
- 在 $L^2$ 标准正交基下 $(w_k, w_j) = \delta_{kj}$，投影方程直接化为标准一阶线性 ODE 组
  $$\overline{d}'(t) + B(t)\overline{d}(t) = \overline{F}(t), \qquad \overline{d}(0) = \bigl((g, w_1), \dots, (g, w_m)\bigr)^{\mathsf{T}}.$$
  *(注：若改取一般线性无关基 $\{w_k\}$，则左边带有正定可逆质量矩阵 $A_{jk} = (w_k, w_j)$，化为 $A\overline{d}' + B\overline{d} = \overline{F}$，左乘 $A^{-1}$ 同样化为标准线性 ODE 组。)*
- 因系数矩阵 $B(\cdot) \in L^\infty(0, T)$ 且 $\overline{F} \in L^2(0, T)$，由线性 ODE 的标准存在唯一性理论，对每个 $m \ge 1$ 存在唯一的绝对连续解 $\overline{d}(t)$，从而唯一确定逼近解 $\overline{u}_m$。

## 2. 关于维数 $m$ 一致的能量估计

要让 $m \to \infty$ 时抽出弱收敛子列，必须证明 $\{\overline{u}_m\}$ 与 $\{\overline{u}_m'\}$ 的范数有一致上界（不依赖于 $m$）：

**定理 6.5（能量估计）**：存在仅依赖 $\Omega, T$ 与 $L$ 的系数（**与 $m$ 无关**）的常数 $C > 0$，使得对一切 $m \ge 1$ 均有
$$\max_{0\le t\le T}\|\overline{u}_m(t)\|_{L^2(\Omega)} + \|\overline{u}_m\|_{L^2(0, T; H_0^1(\Omega))} + \|\overline{u}_m'\|_{L^2(0, T; H^{-1}(\Omega))} \le C\Bigl(\|\overline{f}\|_{L^2(0, T; L^2(\Omega))} + \|g\|_{L^2(\Omega)}\Bigr).$$

**证明**：分三步依次控住左端三项。

**第一步：建立基本微分不等式并控住 $\max_t \|\overline{u}_m(t)\|_{L^2}$。**
将第 $j$ 条投影方程乘以 $d_m^j(t)$ 并对 $j = 1, \dots, m$ 求和，得到
$$(\overline{u}_m'(t), \overline{u}_m(t)) + B[\overline{u}_m(t), \overline{u}_m(t); t] = (\overline{f}(t), \overline{u}_m(t)).$$
左端第一项为 $\frac{d}{dt}\bigl(\frac{1}{2}\|\overline{u}_m(t)\|_{L^2}^2\bigr)$，第二项套 Gårding 不等式（引理 6.3(2)），右端套 Cauchy–Young 不等式 $|(\overline{f}, \overline{u}_m)| \le \frac{1}{2}\|\overline{f}\|_{L^2}^2 + \frac{1}{2}\|\overline{u}_m\|_{L^2}^2$，合并得核心能量不等式：
$$\frac{d}{dt}\left(\frac{1}{2}\|\overline{u}_m(t)\|_{L^2}^2\right) + \beta\|\overline{u}_m(t)\|_{H_0^1}^2 \le \frac{1}{2}\|\overline{f}(t)\|_{L^2}^2 + \left(\frac{1}{2} + \gamma\right)\|\overline{u}_m(t)\|_{L^2}^2.$$
记 $\eta(t) := \|\overline{u}_m(t)\|_{L^2}^2$、$\xi(t) := \|\overline{f}(t)\|_{L^2}^2$，丢去左端非负项 $\beta\|\overline{u}_m\|_{H_0^1}^2$ 即得 $\eta'(t) \le (1 + 2\gamma)\eta(t) + \xi(t)$。由 Gronwall 不等式并利用正交投影性质 $\eta(0) = \|\pi_{\Omega_m}g\|_{L^2}^2 \le \|g\|_{L^2}^2$（修正原讲义漏写 $\|\overline{f}\|_{L^2(0,T;L^2)}$ 平方的笔误）：
$$\max_{0\le t\le T}\|\overline{u}_m(t)\|_{L^2}^2 \le e^{(1 + 2\gamma)T}\left(\|g\|_{L^2}^2 + \|\overline{f}\|_{L^2(0, T; L^2)}^2\right).$$

**第二步：积分核心能量不等式控住 $\|\overline{u}_m\|_{L^2(0, T; H_0^1)}$。**
将核心能量不等式在 $[0, T]$ 上积分，利用 $\frac{1}{2}\|\overline{u}_m(T)\|_{L^2}^2 \ge 0$ 与第一步的上界：
$$\beta\int_0^T \|\overline{u}_m(t)\|_{H_0^1}^2\,dt \le \frac{1}{2}\|g\|_{L^2}^2 + \frac{1}{2}\|\overline{f}\|_{L^2(0, T; L^2)}^2 + \left(\frac{1}{2} + \gamma\right)T\max_{0\le t\le T}\|\overline{u}_m(t)\|_{L^2}^2 \le C_1\left(\|g\|_{L^2}^2 + \|\overline{f}\|_{L^2(0, T; L^2)}^2\right).$$

**第三步：利用双正交基控住 $\|\overline{u}_m'\|_{L^2(0, T; H^{-1})}$。**
任取 $v \in H_0^1(\Omega)$ 且 $\|v\|_{H_0^1} \le 1$，将其按 $L^2$-正交分解为 $v = v_1 + v_2$（$v_1 \in \Omega_m$，$v_2 \in \Omega_m^{\perp_{L^2}}$）。正因为 $\{w_k\}$ **同时在 $H_0^1(\Omega)$ 中正交**，$v_1$ 恰好也是 $v$ 在 $\Omega_m$ 上的 $H_0^1$-正交投影，故 $\|v_1\|_{H_0^1} \le \|v\|_{H_0^1} \le 1$！同时 $\overline{u}_m'(t) \in \Omega_m$ 满足 $(\overline{u}_m'(t), v_2) = 0$，于是投影方程与引理 6.3(1) 给出（修正原讲义把 $v_1$ 误写为 $v$ 以及多写平方的笔误）：
$$|\langle\overline{u}_m'(t), v\rangle| = |(\overline{u}_m'(t), v_1)| = \bigl|(\overline{f}(t), v_1) - B[\overline{u}_m(t), v_1; t]\bigr| \le \bigl(\|\overline{f}(t)\|_{L^2} + M\|\overline{u}_m(t)\|_{H_0^1}\bigr)\|v_1\|_{H_0^1} \le C_2\bigl(\|\overline{f}(t)\|_{L^2} + \|\overline{u}_m(t)\|_{H_0^1}\bigr).$$
对所有 $\|v\|_{H_0^1} \le 1$ 取上确界得 $\|\overline{u}_m'(t)\|_{H^{-1}} \le C_2(\|\overline{f}(t)\|_{L^2} + \|\overline{u}_m(t)\|_{H_0^1})$；两边平方并在 $[0, T]$ 上积分，代入第二步的上界即得第三项估计。合并三步开方即证。$\square$

## 3. 弱紧性取极限：弱解的存在性

**定理 6.6（线性抛物型方程弱解的存在性）**：在 §6.1 假设下，初边值问题存在弱解（结合定理 6.2 即存在唯一弱解）。

**证明**：分三步完成——抽弱收敛子列、验证弱方程、验证初值条件。

1. **提取弱收敛子列**：由能量估计（定理 6.5），$\{\overline{u}_m\}$ 在可分 Hilbert 空间 $L^2(0, T; H_0^1(\Omega))$ 中有界，$\{\overline{u}_m'\}$ 在 $L^2(0, T; H^{-1}(\Omega))$ 中有界。由 Hilbert 空间的弱序列紧性（§4.8 定理 4.27），存在子列（仍记为 $\overline{u}_m$）以及 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$、$\overline{w} \in L^2(0, T; H^{-1}(\Omega))$，使得
   $$\overline{u}_m \rightharpoonup \overline{u} \quad (\text{于 } L^2(0, T; H_0^1)), \qquad \overline{u}_m' \rightharpoonup \overline{w} \quad (\text{于 } L^2(0, T; H^{-1})).$$
   在时间弱导数定义 $\int_0^T \phi'(t)(\overline{u}_m(t), v)\,dt = -\int_0^T \phi(t)\langle\overline{u}_m'(t), v\rangle\,dt$（$\phi \in C_c^\infty(0, T),\ v \in H_0^1$）中令 $m \to \infty$，即知 $\overline{w} = \overline{u}'$。由时间连续性引理（引理 6.1），修改零测集后 $\overline{u} \in C([0, T]; L^2(\Omega))$。

2. **验证弱方程**：固定正整数 $N$，取有限基测试函数 $\overline{v}(t) = \sum_{k=1}^N d^k(t)w_k$，其中 $d^k \in C^1[0, T]$。对一切 $m \ge N$，将第 $k$ 条投影方程乘以 $d^k(t)$ 求和并在 $[0, T]$ 上积分，得
   $$\int_0^T \Bigl(\langle\overline{u}_m'(t), \overline{v}(t)\rangle + B[\overline{u}_m(t), \overline{v}(t); t]\Bigr)\,dt = \int_0^T (\overline{f}(t), \overline{v}(t))\,dt.$$
   对固定 $\overline{v}$，泛函 $\overline{z} \mapsto \int_0^T B[\overline{z}(t), \overline{v}(t); t]\,dt$ 是 $L^2(0, T; H_0^1)$ 上的有界线性泛函（由双线性型的有界性引理 6.3(1)），故沿子列令 $m \to \infty$ 直接过弱极限得
   $$\int_0^T \Bigl(\langle\overline{u}'(t), \overline{v}(t)\rangle + B[\overline{u}(t), \overline{v}(t); t]\Bigr)\,dt = \int_0^T (\overline{f}(t), \overline{v}(t))\,dt.$$
   由于这类有限基光滑函数在 $L^2(0, T; H_0^1(\Omega))$ 中稠密，上式对一切 $\overline{v} \in L^2(0, T; H_0^1(\Omega))$ 成立；特别地取 $\overline{v}(t) = \phi(t)v$（$\phi \in C_c^\infty(0, T),\ v \in H_0^1$），即得 $\langle\overline{u}'(t), v\rangle + B[\overline{u}(t), v; t] = (\overline{f}(t), v)$ 对几乎处处的 $t \in [0, T]$ 成立。

3. **验证初值 $\overline{u}(0) = g$（时间分部积分过极限）**：上面只用了 $\overline{v}$ 的内部测试，还需核对 $t = 0$ 处的取值。再取形如 $\overline{v}(t) = \sum_{k=1}^N d^k(t)w_k$ 且满足**末端为零** $\overline{v}(T) = 0$ 的函数，对极限弱方程与 Galerkin 方程（$m \ge N$）分别关于 $t$ 分部积分（利用引理 6.1(2) 的极化形式）：
   $$\begin{aligned}
   \int_0^T \Bigl(-\langle\overline{v}'(t), \overline{u}(t)\rangle + B[\overline{u}(t), \overline{v}(t); t]\Bigr)\,dt &= \int_0^T (\overline{f}(t), \overline{v}(t))\,dt + (\overline{u}(0), \overline{v}(0)), \\
   \int_0^T \Bigl(-\langle\overline{v}'(t), \overline{u}_m(t)\rangle + B[\overline{u}_m(t), \overline{v}(t); t]\Bigr)\,dt &= \int_0^T (\overline{f}(t), \overline{v}(t))\,dt + (\overline{u}_m(0), \overline{v}(0)).
   \end{aligned}$$
   在第二式中令 $m \to \infty$：左端由弱收敛 $\overline{u}_m \rightharpoonup \overline{u}$ 收敛到第一式左端，右端因 $\overline{u}_m(0) = \pi_{\Omega_m}g \to g$ 于 $L^2(\Omega)$ 而收敛到 $\int_0^T(\overline{f}, \overline{v})\,dt + (g, \overline{v}(0))$。两式相减得 $(\overline{u}(0) - g, \overline{v}(0)) = 0$。因 $\overline{v}(0) = \sum_{k=1}^N d^k(0)w_k$ 跑遍 $L^2(\Omega)$ 的稠密子空间 $\bigcup_N \Omega_N$，必有 $\overline{u}(0) = g$。$\square$

---

# 6.5 半线性抛物方程的存在性：Banach 不动点法

现在考虑带非线性反应项的半线性抛物型初边值问题：
$$\begin{cases}
u_t + Lu = f(u), & (t, x) \in \Omega_T, \\
u(t, x) = 0, & t \in (0, T],\ x \in \partial\Omega, \\
u(0, x) = g(x) \in L^2(\Omega), & x \in \Omega,
\end{cases}$$
其中 $Lu := -\sum_{i, j=1}^d (a_{ij}(x) u_{x_i})_{x_j}$ 是一致椭圆算子（$a_{ij} = a_{ji} \in L^\infty(\Omega)$，椭圆常数 $\theta > 0$），且 $f: \mathbb{R} \to \mathbb{R}$ 是全局 **Lipschitz 连续函数**（常数记为 $L_f$，即 $|f(z_1) - f(z_2)| \le L_f |z_1 - z_2|$；记号上区分于微分算子 $L$）。

## 1. 工具：Banach 不动点定理与 ODE 模板

**定理 6.7（Banach 不动点定理 / 压缩映射原理）**：设 $(X, d)$ 是非空完备度量空间（特别地，Banach 空间或其任意非空闭子集），映射 $A: X \to X$ 满足严格压缩条件
$$d\bigl(A[u], A[\widetilde{u}]\bigr) \le \gamma\, d(u, \widetilde{u}), \qquad \forall u, \widetilde{u} \in X,$$
其中常数 $\gamma \in [0, 1)$。则 $A$ 在 $X$ 中存在唯一不动点 $u_* = A[u_*]$。

**证明**：任取起点 $u_0 \in X$，迭代定义 $u_{n+1} := A[u_n]$。归纳立得 $d(u_{k+1}, u_k) \le \gamma^k d(u_1, u_0)$，故对任意 $m \ge 1$ 与 $n \ge 0$ 由三角不等式有
$$d(u_n, u_{n+m}) \le \sum_{k=n}^{n+m-1} d(u_{k+1}, u_k) \le \frac{\gamma^n}{1 - \gamma} d(u_1, u_0) \to 0 \qquad (n \to \infty).$$
因此 $\{u_n\}$ 是完备空间 $X$ 中的 Cauchy 列，收敛到某 $u_* \in X$。因压缩映射必连续，在 $u_{n+1} = A[u_n]$ 中令 $n \to \infty$ 得 $u_* = A[u_*]$（存在性）。若 $u_*, \widetilde{u}_*$ 均为不动点，则 $d(u_*, \widetilde{u}_*) = d(A[u_*], A[\widetilde{u}_*]) \le \gamma\, d(u_*, \widetilde{u}_*)$，由 $\gamma < 1$ 必有 $u_* = \widetilde{u}_*$（唯一性）。$\square$

**经典模板（ODE 的 Picard–Lindelöf 局部转全局策略）**：考察 $\dot{x}(t) = f(t, x(t)),\ x(0) = a$（$f$ 连续且关于 $x$ 全局 Lipschitz，常数为 $L_f$）。取 Banach 空间 $C[0, T]$ 的非空闭子集 $X := \{x \in C[0, T] : x(0) = a\}$（配最大范数），定义积分算子（修正原讲义遗漏初值 $+a$ 的笔误）：
$$A[x](t) := a + \int_0^t f\bigl(s, x(s)\bigr)\,ds.$$
显然 $A$ 将 $X$ 映入 $X$，且对任意 $t \in [0, T]$：
$$|A[x](t) - A[\widetilde{x}](t)| \le \int_0^T |f(s, x(s)) - f(s, \widetilde{x}(s))|\,ds \le L_f T \|x - \widetilde{x}\|_X \implies \|A[x] - A[\widetilde{x}]\|_X \le L_f T \|x - \widetilde{x}\|_X.$$
只要取步长 $T_1 < 1/L_f$，由 Banach 不动点定理（定理 6.7）立得 $[0, T_1]$ 上的唯一解。关键在于**步长 $T_1$ 只依赖 Lipschitz 常数 $L_f$，与初值 $a$ 无关**——因此以 $x(T_1)$ 为新初值，用同样步长依次延拓到 $[T_1, 2T_1], [2T_1, 3T_1], \dots$，便得到全时间 $[0, \infty)$ 上的全局解！

## 2. 半线性抛物方程的全局弱解存在唯一性

把上面 ODE 的“短时压缩 + 固定步长迭代延拓”模板原封不动搬到半线性抛物方程上：

**定理 6.8（半线性抛物方程全局弱解的存在唯一性）**：对任意 $T > 0$ 与 $g \in L^2(\Omega)$，半线性问题 $u_t + Lu = f(u),\ u|_{\partial\Omega} = 0,\ u(0) = g$ 存在唯一弱解 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$（满足 $\overline{u}' \in L^2(0, T; H^{-1}(\Omega))$，从而 $\overline{u} \in C([0, T]; L^2(\Omega))$）。

**证明**：取 Banach 空间 $X := C([0, T_1]; L^2(\Omega))$（配最大范数 $\|v\|_X := \max_{0\le t\le T_1}\|v(t)\|_{L^2(\Omega)}$，其中短时间步长 $T_1 > 0$ 待定）。分三步完成：

1. **构造求解映射 $A: X \to X$（验证良定性）**：任取 $\overline{u} \in X$，令 $h(t, x) := f(u(t, x))$。由 $f$ 的 Lipschitz 连续性有 $|f(z)| \le |f(0)| + L_f|z|$，平方得 $|f(z)|^2 \le 2|f(0)|^2 + 2L_f^2 z^2 =: C_0(1 + z^2)$，从而
   $$\int_0^{T_1}\int_\Omega |h(t, x)|^2\,dx\,dt \le C_0\int_0^{T_1}\int_\Omega \bigl(1 + |u(t, x)|^2\bigr)\,dx\,dt \le C_0 T_1\bigl(|\Omega| + \|\overline{u}\|_X^2\bigr) < \infty,$$
   即 $h \in L^2(\Omega_{T_1})$。于是调用已建立的线性抛物存在唯一性理论（定理 6.2 与定理 6.6），线性问题
   $$w_t + Lw = f(u) \quad (\text{于 }\Omega_{T_1}), \qquad w|_{\partial\Omega} = 0, \qquad w(0) = g$$
   存在唯一弱解 $\overline{w} \in L^2(0, T_1; H_0^1(\Omega))$ 且 $\overline{w}' \in L^2(0, T_1; H^{-1}(\Omega))$；由时间连续性引理（引理 6.1）自动有 $\overline{w} \in C([0, T_1]; L^2(\Omega)) = X$。定义 $A[\overline{u}] := \overline{w}$，即得良定映射 $A: X \to X$。

2. **证明 $T_1$ 充分小时 $A$ 严格压缩（Poincaré 吸收）**：对任意 $\overline{u}, \widetilde{u} \in X$，记 $\overline{w}_1 = A[\overline{u}]$、$\overline{w}_2 = A[\widetilde{u}]$ 及差函数 $z := \overline{w}_1 - \overline{w}_2$（满足 $z(0) = 0$）。两弱方程相减，按时间积分弱方程（命题 6.4）与 $L^2$ 能量求导公式（引理 6.1(2)）取测试函数 $z$，并利用一致椭圆性 $B[z, z] \ge \theta\|\nabla z\|_{L^2}^2$ 与 $f$ 的 Lipschitz 性质：
   $$\begin{aligned}
   \frac{1}{2}\frac{d}{dt}\|z(t)\|_{L^2}^2 + \theta\|\nabla z(t)\|_{L^2}^2 &\le \bigl(f(\overline{u}) - f(\widetilde{u}), z\bigr) \\
   &\le L_f\|\overline{u} - \widetilde{u}\|_{L^2}\|z\|_{L^2} \\
   &\le \frac{L_f^2}{4\varepsilon}\|\overline{u} - \widetilde{u}\|_{L^2}^2 + \varepsilon\|z\|_{L^2}^2.
   \end{aligned}$$
   由 Poincaré 不等式（§4.8 定理 4.28，$\|z\|_{L^2}^2 \le K\|\nabla z\|_{L^2}^2$），取 $\varepsilon := \frac{\theta}{K}$ 使右端 $\varepsilon\|z\|_{L^2}^2 \le \theta\|\nabla z\|_{L^2}^2$ 恰好被左端梯度项完全吸收，整理得
   $$\frac{d}{dt}\|z(t)\|_{L^2}^2 \le \frac{K L_f^2}{2\theta}\|\overline{u}(t) - \widetilde{u}(t)\|_{L^2}^2.$$
   在 $[0, t]$（$t \le T_1$）上积分（用 $z(0) = 0$），再对 $t \in [0, T_1]$ 取最大值并开方：
   $$\|A[\overline{u}] - A[\widetilde{u}]\|_X = \max_{0\le t\le T_1}\|z(t)\|_{L^2} \le \sqrt{\frac{K L_f^2 T_1}{2\theta}}\,\|\overline{u} - \widetilde{u}\|_X.$$
   因此只需选取充分小的固定步长 $T_1 < \dfrac{2\theta}{K L_f^2}$（例如取 $T_1 = \dfrac{\theta}{K L_f^2}$，修正原讲义误将 $T_1$ 写反为 $\frac{L}{8\varepsilon}$ 的笔误），即有压缩因子 $\gamma = \sqrt{\frac{K L_f^2 T_1}{2\theta}} < 1$。由 Banach 不动点定理（定理 6.7），存在唯一不动点 $\overline{u} = A[\overline{u}]$，即 $[0, T_1]$ 上的弱解。

3. **迭代延拓至全局与全局唯一性**：因 $\overline{u} \in C([0, T_1]; L^2(\Omega))$，在终点处天然有 $\overline{u}(T_1) \in L^2(\Omega)$；又上述步长 $T_1 = \frac{\theta}{K L_f^2}$ 仅依赖 $\theta, K, L_f$ 而与初值无关，故以 $\overline{u}(T_1)$ 为新初值重复第 1–2 步，立即把解延拓到 $[T_1, 2T_1]$、$[2T_1, 3T_1]$……有限步即覆盖任意给定的 $[0, T]$。*(注：若问题像 Evans §9.2.1 那样额外要求初值属于 $H_0^1(\Omega)$，由 $\overline{u} \in L^2(0, T_1; H_0^1)$ 必存在 $t_0 \in [T_1/2, T_1]$ 使 $\overline{u}(t_0) \in H_0^1(\Omega)$，改从 $t_0$ 延拓到 $[t_0, t_0 + T_1]$ 同样以固定步长覆盖全域。)*

   最后证全局唯一性：若 $\overline{u}, \widetilde{u}$ 是 $[0, T]$ 上任意两个弱解，则它们均为 $A$ 的不动点，直接代入第 2 步得到的微分不等式得 $\frac{d}{dt}\|\overline{u} - \widetilde{u}\|_{L^2}^2 \le \frac{K L_f^2}{2\theta}\|\overline{u} - \widetilde{u}\|_{L^2}^2$ 且差在 $t = 0$ 为 $0$，由 Gronwall 不等式立得 $\overline{u} \equiv \widetilde{u}$ 于 $[0, T]$。$\square$

---

## 全章回顾：§6.1–6.5 逻辑脉络总图

1. **§6.1–6.2（弱解框架）**：把抛物型 PDE 改写为 $H_0^1(\Omega) \subset L^2(\Omega) \subset H^{-1}(\Omega)$ 三元组上的抽象一阶演化方程；由时间磨光与一致 Cauchy 性建立核心引理 6.1（$\overline{u} \in C([0, T]; L^2(\Omega))$ 且 $\frac{d}{dt}\|\overline{u}\|_{L^2}^2 = 2\langle\overline{u}', \overline{u}\rangle$），赋初值 $\overline{u}(0) = g$ 以严格意义。
2. **§6.3（能量下界与唯一性）**：一致椭圆性 $\implies$ Gårding 不等式（引理 6.3），配时间积分弱方程（命题 6.4）与 Gronwall 不等式立得唯一性（定理 6.2）。
3. **§6.4（Galerkin 存在性）**：取 $-\Delta$ 的双正交特征基把 PDE 投影为线性 ODE 组，依次建立 $L^\infty_t L^2_x$、$L^2_t H_0^1$ 与 $L^2_t H^{-1}$ 一致能量估计（定理 6.5），用弱紧性抽极限并以时间分部积分验证初值（定理 6.6）。
4. **§6.5（半线性不动点法）**：将线性求解器封装为 $C([0, T_1]; L^2(\Omega))$ 上的自映射，借 Poincaré 吸收在短时间步长 $T_1 < \frac{2\theta}{KL_f^2}$ 上证明严格压缩，结合 Banach 不动点定理（定理 6.7）与无关初值的固定步长迭代延拓得到全局存在唯一性（定理 6.8）。

