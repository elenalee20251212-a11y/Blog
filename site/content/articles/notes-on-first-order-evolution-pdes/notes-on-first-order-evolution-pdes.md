---
title: notes-on-first-order-evolution-pdes
date: 2026-12-30
category: miscellaneous/inbox/unclassified
---
# 偏微分方程讲义（第六章 §6.1–6.5）：一阶演化型（二阶抛物型）偏微分方程

**预设读者基础与定位**：本文衔接第四章 §4.8（Sobolev 空间 $H^1(\Omega), H_0^1(\Omega)$、Poincaré 不等式、变分法基本引理的 $L^1_{\mathrm{loc}}$ 版本、Hilbert 空间的弱序列紧性）和第五章（Gronwall 不等式），**不预设系统学过泛函分析**——文中用到的 Banach 空间、连续线性泛函与对偶空间 $H^{-1}(\Omega)$、取值于函数空间的曲线空间 $L^2(0, T; X)$ 与时间弱导数均在首次出现处从头讲清。全文完整覆盖原讲义 §6.1–6.5 的全部定义、引理、命题、定理与例子，并修正原讲义中的多处记号错误与证明缺口（参考 Evans §5.9.2、§7.1 与 §9.2.1）。

---

## 导言：把抛物型 PDE 看作函数空间中的一阶演化方程

本章研究有界开集 $\Omega \subset \mathbb{R}^d$ 上散度形式的二阶抛物型初边值问题：
$$\begin{cases}
u_t + Lu = f(t, x), & (t, x) \in \Omega_T := (0, T] \times \Omega, \\
u(t, x) = 0, & t \in (0, T],\ x \in \partial\Omega, \\
u(0, x) = g(x), & x \in \Omega,
\end{cases}$$
其中 $L$ 是依赖时间的一般二阶一致椭圆算子（当 $L = -\Delta$ 时即标准热方程）。（物理背景：它刻画热传导或化学物质浓度随时间的演化——二阶项对应扩散、一阶项对应输运、零阶项对应生成或耗散；这提供背景感，下文全部理论完全建立在椭圆算子的能量下界与线性空间结构之上。）

**全章核心思路（从弱解框架到线性、再到半线性）**：
1. **换视角与建弱解框架（§6.1–6.2）**：把二元函数 $u(t, x)$ 看作随时间 $t$ 演化的空间函数曲线 $\overline{u}: [0, T] \to H_0^1(\Omega)$，零边界条件 $u|_{\partial\Omega} = 0$ 直接编码在空间 $H_0^1(\Omega)$ 中。对方程乘测试函数 $v \in H_0^1(\Omega)$ 分部积分后，二阶空间导数降为一阶双线性型 $B[\overline{u}(t), v; t]$；与此同时，时间导数 $\overline{u}'(t)$ 一般不再是普通 $L^2$ 函数，而是自然表现为作用在测试函数 $v \in H_0^1(\Omega)$ 上的连续线性泛函（落在对偶空间 $H^{-1}(\Omega)$ 中）。随后证明核心引理 6.1，确保弱解自动是时间连续的 $L^2$ 曲线 $\overline{u} \in C([0, T]; L^2(\Omega))$，使初值 $\overline{u}(0) = g$ 有明确意义。
2. **线性理论：Gårding 能量下界 + 有限维 Galerkin 逼近（§6.3–6.4）**：一致椭圆性给出双线性型的 Gårding 下界（引理 6.3），配 Gronwall 不等式立刻锁定弱解唯一性（定理 6.2）。存在性则采用 **Galerkin 方法**：把无限维方程投影到有限维子空间 $\Omega_m$ 上变成必定有解的线性 ODE 组，建立关于维数 $m$ 一致的能量估计（定理 6.5），再用 Hilbert 空间的弱序列紧性取子列过极限（定理 6.6）。
3. **半线性推广：Banach 不动点法（§6.5）**：对带 Lipschitz 非线性项的反应–扩散方程 $u_t + Lu = f(u)$，把线性求解器封装成映射 $A: u \mapsto w$（解 $w_t + Lw = f(u)$）。证明时间步长 $T_1$ 充分小时 $A$ 在 $C([0, T_1]; L^2(\Omega))$ 上严格压缩，由 Banach 不动点定理（定理 6.7）得短时解；又因步长 $T_1$ 与初值无关，逐段迭代延拓即得全局存在唯一性（定理 6.8）。

### 本章前置概念与常用工具（零泛函分析门槛速览）

**1. Banach 空间、连续线性泛函与对偶空间**

**Banach 空间**就是完备的赋范线性空间（每个 Cauchy 列都按范数收敛到空间内部），例如 $\mathbb{R}^d$、$C[0, T]$、$L^2(\Omega)$、$H_0^1(\Omega)$；配备内积且完备的即为 **Hilbert 空间**（如 $L^2(\Omega)$、$H_0^1(\Omega)$）。

设 $X$ 是赋范线性空间。一个线性映射 $\varphi: X \to \mathbb{R}$ 称为**有界（等价于连续）线性泛函**，如果存在常数 $C \ge 0$ 使得 $|\varphi(v)| \le C\|v\|_X$ 对所有 $v \in X$ 成立（在有限维 $\mathbb{R}^n$ 中，它就是行向量与列向量的点积）。所有有界线性泛函组成 $X$ 的**对偶空间** $X^*$，配备对偶范数
$$\|\varphi\|_{X^*} := \sup\bigl\{|\varphi(v)| : v \in X,\ \|v\|_X \le 1\bigr\},$$
由此立得基本控制式 $|\varphi(v)| \le \|\varphi\|_{X^*}\|v\|_X$（对非零 $v$ 把单位向量 $v/\|v\|_X$ 代入上确界即得）。通常把 $\varphi(v)$ 记作配对 $\langle \varphi, v\rangle$。

**2. 取值于函数空间的曲线空间 $L^2(0, T; X)$ 与 $C([0, T]; X)$**

把时空二元函数 $u(t, x)$ 看作“每个时刻 $t \in [0, T]$ 给出一张空间截面函数 $\overline{u}(t) := u(t, \cdot) \in X$”的曲线 $\overline{u}: [0, T] \to X$：
- $L^2(0, T; X)$ 由（可测且）截面范数平方可积的曲线组成，配备范数 $\|\overline{u}\|_{L^2(0, T; X)} := \left(\int_0^T \|\overline{u}(t)\|_X^2\,dt\right)^{1/2} < \infty$。特别地，当 $X = L^2(\Omega)$ 时，由 Fubini 定理它就是普通的时空平方可积空间 $L^2(\Omega_T)$。
- $C([0, T]; X)$ 由关于时间连续的曲线组成（即 $s \to t$ 时 $\|\overline{u}(s) - \overline{u}(t)\|_X \to 0$），配备最大范数 $\|\overline{u}\|_{C([0, T]; X)} := \max_{0\le t\le T}\|\overline{u}(t)\|_X$，仍是 Banach 空间。

**3. 可分 Hilbert 空间、标准正交基与弱收敛**

本章用到的 $L^2(\Omega)$、$H_0^1(\Omega)$、$H^{-1}(\Omega)$ 以及以它们为值域的 $L^2(0, T; X)$ 都是**可分 Hilbert 空间**（存在可数稠密子集，从而存在可数标准正交基 $\{w_k\}_{k=1}^\infty$，任意元素可展开为 $v = \sum_{k=1}^\infty (v, w_k)_H w_k$）。

回忆 §4.8，Hilbert 空间 $H$ 中的**弱收敛** $u_m \rightharpoonup u$ 指：对**每一个连续线性泛函** $\Lambda \in H^*$ 均有数列收敛 $\Lambda(u_m) \to \Lambda(u)$（等价于对每个 $v \in H$ 有 $(u_m, v)_H \to (u, v)_H$）。核心工具是 **Hilbert 空间的弱序列紧性（§4.8 定理 4.27）**：任何有界列都存在弱收敛子列。

**4. Laplacian 的双正交特征基（§6.4 干净黑盒）**

类比一维区间 $(0, \pi)$ 上的正弦基 $w_k(x) = \sqrt{\frac{2}{\pi}}\sin(kx)$（满足 $-w_k'' = k^2 w_k$，既在 $L^2$ 中标准正交，又因 $\int_0^\pi w_k' w_j'\,dx = k^2\delta_{kj}$ 而在 $H_0^1$ 中正交），在一般有界开集 $\Omega \subset \mathbb{R}^d$ 上，Dirichlet 特征值问题 $-\Delta w_k = \lambda_k w_k$（$w_k \in H_0^1(\Omega)$，$\lambda_k > 0$）有一组光滑特征函数 $\{w_k\}_{k=1}^\infty$，它**同时是 $L^2(\Omega)$ 的标准正交基，也是 $H_0^1(\Omega)$ 的正交基**：
$$(w_k, w_j)_{L^2} = \delta_{kj}, \qquad (w_k, w_j)_{H_0^1} = \int_\Omega (w_k w_j + \nabla w_k\cdot\nabla w_j)\,dx = (1 + \lambda_k)\delta_{kj}.$$

**5. 前章已备不等式**

$H_0^1(\Omega)$ 上的 Poincaré 不等式 $\|u\|_{L^2}^2 \le K\|\nabla u\|_{L^2}^2$（§4.8 定理 4.28）、带参数 Cauchy–Young 不等式 $ab \le \varepsilon a^2 + \frac{1}{4\varepsilon}b^2$，以及 Gronwall 不等式（§5 前置工具 4）。

---

# 6.1 方程设置与一致椭圆性

设 $\Omega \subset \mathbb{R}^d$ 是有界开集，$T > 0$，记 $\Omega_T := (0, T]\times\Omega$。考虑散度形式的二阶空间算子
$$Lu := -\operatorname{div}\bigl(A(t, x)\nabla u\bigr) + b(t, x)\cdot\nabla u + c(t, x) u = -\sum_{i, j=1}^d \bigl(a_{ij}(t, x) u_{x_i}\bigr)_{x_j} + \sum_{i=1}^d b_i(t, x) u_{x_i} + c(t, x) u,$$
其中矩阵 $A(t, x) = (a_{ij}(t, x))$ 对称（$a_{ij} = a_{ji}$），向量 $b = (b_1, \dots, b_d)$（修正原讲义零阶项遗漏因子 $u$ 的笔误）。三个最常用的具体特例：
- **标准热方程**：$A = I,\ b = 0,\ c = 0$，即 $Lu = -\Delta u$；
- **一维变系数热方程**：$d = 1,\ A = a(x),\ b = c = 0$，即 $Lu = -\partial_x(a(x)\partial_x u)$（见 §6.3 配套习题 1）；
- **一般情形**：在扩散主部 $-\operatorname{div}(A\nabla u)$ 之上附加低阶一阶项 $b\cdot\nabla u$ 与零阶项 $cu$。

**定义 6.1（一致椭圆性）**：若存在常数 $\theta > 0$，使得对称矩阵 $A(t, x) = (a_{ij}(t, x))$ 在所有 $(t, x) \in \Omega_T$ 处的最小特征值均 $\ge \theta$，即
$$\sum_{i, j=1}^d a_{ij}(t, x)\xi_i\xi_j \ge \theta|\xi|^2, \qquad \forall (t, x) \in \Omega_T,\quad \forall \xi \in \mathbb{R}^d,$$
则称 $L$ 是一致椭圆的（此时称 $\partial_t + L$ 为一致抛物型算子）。

**全文对线性方程的基本假设**：
1. $L$ 是一致椭圆的；
2. 系数一致有界：$a_{ij}, b_i, c \in L^\infty(\Omega_T)$；
3. 源项与初值平方可积：$f \in L^2(\Omega_T)$，$g \in L^2(\Omega)$。

回忆 §4.8 的零边值 Sobolev 空间 $H_0^1(\Omega) := \overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^1(\Omega)}}$，配备规范的 $H^1$ 范数（修正原讲义漏开平方根的笔误）：
$$\|h\|_{H_0^1(\Omega)} := \|h\|_{H^1(\Omega)} = \left(\int_\Omega \bigl(|h(x)|^2 + |\nabla h(x)|^2\bigr)\,dx\right)^{1/2}.$$
粗略地说，$H_0^1(\Omega)$ 由满足 $h, \nabla h \in L^2(\Omega)$ 且在 $\partial\Omega$ 上为零的函数组成。把解 $u(t, x)$ 看作从时间 $t \in [0, T]$ 映到 $H_0^1(\Omega)$ 的函数，零边界条件 $u|_{\partial\Omega} = 0$ 就自动编码在函数空间之中。

---

# 6.2 弱解的定义与 $H_0^1 \subset L^2 \subset H^{-1}$ 框架

## 1. 为什么要做分部积分，以及双线性型 $B[u, v; t]$ 到底是什么？

定义截面记号 $[\overline{u}(t)](x) := u(t, x)$ 与 $[\overline{f}(t)](x) := f(t, x)$。由 Fubini 定理，
$$f \in L^2(\Omega_T) \Longleftrightarrow \int_0^T \|\overline{f}(t)\|_{L^2(\Omega)}^2\,dt < \infty \Longleftrightarrow \overline{f} \in L^2(0, T; L^2(\Omega)).$$

在基本假设下，系数 $a_{ij}$ 只是 $L^\infty$ 函数（未必可微），而且我们不希望预先要求解 $u$ 具有二阶空间导数。把方程 $u_t + Lu = f$ 乘以零边值测试函数 $v \in H_0^1(\Omega)$（可先想成 $v \in C_c^\infty(\Omega)$）并在 $\Omega$ 上积分，对二阶散度项分部积分一次（因 $v|_{\partial\Omega} = 0$ 边界项消失），就把一个导数从 $u$ 与 $a_{ij}$ 上搬到了 $v$ 上。先看两个最具体的原型，立刻明白 $B[u, v; t]$ 是什么：

- **标准热方程（$Lu = -\Delta u$）**：$\displaystyle\int_\Omega (Lu)v\,dx = \int_\Omega (-\Delta u)v\,dx = \int_\Omega \nabla u\cdot\nabla v\,dx$。取 $v = u$ 时就是梯度能量 $\|\nabla u\|_{L^2}^2$。
- **一维变系数热方程（$Lu = -\partial_x(a(x)\partial_x u)$）**：$\displaystyle\int_0^1 (Lu)v\,dx = \int_0^1 a(x) u_x v_x\,dx$。取 $v = u$ 时就是加权梯度能量 $\int_0^1 a(x)|u_x|^2\,dx \ge \theta\|u_x\|_{L^2}^2$。

对一般的散度型椭圆算子 $Lu = -\operatorname{div}(A\nabla u) + b\cdot\nabla u + cu$，完全相同的分部积分给出
$$-\int_\Omega \operatorname{div}(A\nabla u)\,v\,dx = +\int_\Omega (A\nabla u)\cdot\nabla v\,dx.$$
把 $\int_\Omega (Lu)v\,dx$ 分部积分一次后的整体结果打包记作依赖时间的**双线性型**（修正原讲义第一项误写 $u_{x_i}u_{x_j}$ 为 $u_{x_i}v_{x_j}$）：
$$\begin{aligned}
B[u, v; t]
&:= \int_\Omega \Bigl(\underbrace{(A\nabla u)\cdot\nabla v}_{\text{加权梯度内积（扩散主部）}} + \underbrace{(b\cdot\nabla u)\,v + c\,u v}_{\text{低阶扰动项}}\Bigr)\,dx \\
&= \int_\Omega \left(\sum_{i, j=1}^d a_{ij}(t, x) u_{x_i} v_{x_j} + \sum_{i=1}^d b_i(t, x) u_{x_i} v + c(t, x) u v\right)dx.
\end{aligned}$$

**怎样在思考时抓住 $B[u, v; t]$（不必每次硬代完整求和式）**：
1. **结构含义**：$B[u, v; t]$ 就是**把 $\int_\Omega (Lu)v\,dx$ 分部积分一次后的表达式**；它本质上是**带对称正定权矩阵 $A$ 的梯度内积 $\int_\Omega (A\nabla u)\cdot\nabla v\,dx$（热方程下就是 $\int_\Omega \nabla u\cdot\nabla v\,dx$），再叠加上两个低阶项**；
2. **对角能量 $B[u, u; t]$**：当测试函数取 $v = u$ 时，$B[u, u; t]$ 就是算子 $L$ 的**能量二次型**——主部 $\int_\Omega (A\nabla u)\cdot\nabla u\,dx \ge \theta\|\nabla u\|_{L^2}^2$ 是正定的扩散耗散，低阶项最多带来可控的扰动（这正是下节引理 6.3 的全部内容）。

由此，整个方程就改写成了**既不需要 $u$ 二阶可微、也不需要对 $a_{ij}$ 求导**的弱形式：
$$(\overline{u}'(t), v)_{L^2} + B[\overline{u}(t), v; t] = (\overline{f}(t), v)_{L^2} \qquad (\forall v \in H_0^1(\Omega)).$$
（在标准热方程下，这行式子就是 $\int_\Omega u_t v\,dx + \int_\Omega \nabla u\cdot\nabla v\,dx = \int_\Omega fv\,dx$。）

## 2. 为什么时间导数 $\overline{u}'(t)$ 落在对偶空间 $H^{-1}(\Omega)$ 中？

现在抛开“暂设 $u$ 光滑”的假定，逐项检查上面这个弱方程在最低正则性下，究竟要求 $\overline{u}(t)$ 与 $\overline{u}'(t)$ 属于什么空间（先看 $b_i = c = 0$ 的主部情形就一目了然）：
1. **源项 $(\overline{f}(t), v)_{L^2}$**：因 $\overline{f}(t) \in L^2(\Omega)$ 且 $v \in H_0^1(\Omega) \subset L^2(\Omega)$，由 Cauchy–Schwarz 不等式 $|(\overline{f}(t), v)_{L^2}| \le \|\overline{f}(t)\|_{L^2}\|v\|_{L^2} \le \|\overline{f}(t)\|_{L^2}\|v\|_{H_0^1}$，这一项自然有意义。
2. **空间项 $B[\overline{u}(t), v; t]$**：式子中只出现 $u, \nabla u$ 与 $v, \nabla v$，因系数一致有界，直接用 Cauchy–Schwarz 不等式即有 $|B[u, v; t]| \le M\|u\|_{H_0^1}\|v\|_{H_0^1}$（详见引理 6.3）。因此只要 $\overline{u}(t) \in H_0^1(\Omega)$（在时间上平方可积，即 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$），这一项就完全有意义。
3. **关键一步——时间导数项 $\int_\Omega \overline{u}'(t)v\,dx$**：把 $B[\overline{u}(t), v; t]$ 移到等式右边，看看它究竟满足什么估计：
   $$\int_\Omega \overline{u}'(t, x) v(x)\,dx = (\overline{f}(t), v)_{L^2} - B[\overline{u}(t), v; t].$$
   先问：能否期望 $\overline{u}'(t)$ 仍是一个 $L^2(\Omega)$ 函数？**不能**！以最简单的热方程 $u_t = \Delta u$ 为例，我们只要求 $\overline{u}(t) \in H_0^1(\Omega)$（仅有一阶空间弱导数在 $L^2$ 中），根本没有二阶导数在 $L^2$ 中，所以 $\Delta \overline{u}(t)$ 未必是 $L^2$ 函数。

   但右端对每一个测试函数 $v \in H_0^1(\Omega)$ 依然给出一个完全明确的实数，它关于 $v$ 是**线性的**，并且由前面两项的估计立刻有界：
   $$\bigl|(\overline{f}(t), v)_{L^2} - B[\overline{u}(t), v; t]\bigr| \le \bigl(\|\overline{f}(t)\|_{L^2} + M\|\overline{u}(t)\|_{H_0^1}\bigr)\|v\|_{H_0^1}.$$
   **核心区别就在这里**：如果右端能被 $C\|v\|_{L^2}$ 控住，那么这个线性映射就对应一个普通的 $L^2(\Omega)$ 函数；但因为 $B[\overline{u}(t), v; t]$ 里含有 $\nabla v$，右端**只能被 $\|v\|_{H_0^1}$ 控住，不能被 $\|v\|_{L^2}$ 控住**！因此 $\overline{u}'(t)$ 一般不再是逐点取值的 $L^2$ 函数，它在这个方程里的真实数学身份是：**一个吃进测试函数 $v \in H_0^1(\Omega)$、吐出实数 $\langle \overline{u}'(t), v\rangle$ 且受 $\|v\|_{H_0^1}$ 控制的有界线性泛函**。

记 $H_0^1(\Omega)$ 的对偶空间（全体有界线性泛函组成的空间）为 $H^{-1}(\Omega) := [H_0^1(\Omega)]^*$，配备对偶范数
$$\|\varphi\|_{H^{-1}(\Omega)} := \sup\bigl\{|\langle \varphi, v\rangle| : v \in H_0^1(\Omega),\ \|v\|_{H_0^1(\Omega)} \le 1\bigr\}.$$

**具体例子（直观认识 $H^{-1}(\Omega)$）**：
- 任取 $w \in H_0^1(\Omega)$，它的“弱拉普拉斯” $-\Delta w$ 一般不是 $L^2$ 函数，却通过分部积分定义了一个货真价实的 $H^{-1}(\Omega)$ 元素：$v \mapsto \int_\Omega \nabla w\cdot\nabla v\,dx$（因为 $|\int_\Omega \nabla w\cdot\nabla v\,dx| \le \|\nabla w\|_{L^2}\|\nabla v\|_{L^2} \le \|w\|_{H_0^1}\|v\|_{H_0^1}$）。抛物方程中的 $L\overline{u}(t)$ 正是把 $v$ 映到 $B[\overline{u}(t), v; t]$ 的 $H^{-1}(\Omega)$ 元素，因此 $\overline{u}'(t) = \overline{f}(t) - L\overline{u}(t)$ 必然落在 $H^{-1}(\Omega)$ 中！
- 另一个更具体的例子：在一维区间 $(a, b)$ 上，Dirac 分布 $\delta_{x_0}: v \mapsto v(x_0)$ 不是任何 $L^2$ 函数，但对 $v \in H_0^1(a, b)$ 有 $|v(x_0)| = |\int_a^{x_0} v'(x)\,dx| \le \sqrt{b-a}\,\|v\|_{H_0^1}$，故 $\delta_{x_0} \in H^{-1}(a, b)$；同样地，任何散度型源项 $\partial_x G$（$G \in L^2(0, 1)$）未必是 $L^2$ 函数，却通过分部积分 $\langle \partial_x G, v\rangle = -\int_0^1 G v_x\,dx$ 定义了一个 $H^{-1}(0, 1)$ 泛函（满足 $|\langle \partial_x G, v\rangle| \le \|G\|_{L^2}\|v\|_{H_0^1}$），这正是 §6.3 配套习题 1 中误差方程右端的真实身份。

**如何把普通函数 $L^2(\Omega)$ 放进 $H^{-1}(\Omega)$（嵌入链 $H_0^1 \subset L^2 \subset H^{-1}$）**：
每个普通函数 $w \in L^2(\Omega)$ 都通过 $L^2$ 积分自然定义了一个 $H^{-1}(\Omega)$ 中的泛函 $\varphi_w$：
$$\langle \varphi_w, v\rangle := \int_\Omega w(x)v(x)\,dx = (w, v)_{L^2} \qquad (\forall v \in H_0^1(\Omega)).$$
由 Cauchy–Schwarz 不等式 $|\langle \varphi_w, v\rangle| \le \|w\|_{L^2}\|v\|_{L^2} \le \|w\|_{L^2}\|v\|_{H_0^1}$，知 $\|\varphi_w\|_{H^{-1}} \le \|w\|_{L^2}$；而且映射 $w \mapsto \varphi_w$ 是**单射**（若对所有 $v \in H_0^1(\Omega) \supset C_c^\infty(\Omega)$ 有 $\int_\Omega wv\,dx = 0$，由 §4.8 变分法基本引理的 $L^1_{\mathrm{loc}}$ 版本必有 $w = 0$ 几乎处处成立）。因此我们可以把 $L^2(\Omega)$ 无损地看作 $H^{-1}(\Omega)$ 的子空间，得到包含链
$$H_0^1(\Omega) \subset L^2(\Omega) \subset H^{-1}(\Omega), \qquad \text{当 } w \in L^2(\Omega)\text{ 时，}\langle w, v\rangle = (w, v)_{L^2}.$$
*(提醒：我们始终用 $L^2$ 积分 $(w, v)_{L^2}$ 作为连接函数与泛函的桥梁，而**不**用 $H_0^1$ 内积 $(w, v)_{H_0^1}$ 把 $H_0^1$ 等同于 $H^{-1}$，否则会与弱方程中天然出现的 $L^2$ 积分项 $\int u_t v\,dx$ 冲突。后文统一用 $\langle\cdot, \cdot\rangle$ 表示 $H^{-1}$ 与 $H_0^1$ 的配对，用 $(\cdot, \cdot)$ 表示 $L^2$ 内积。)*

## 3. 时间弱导数与弱解的严格定义

现在也能完全清楚地定义“$\overline{u}' \in L^2(0, T; H^{-1}(\Omega))$”的含义：类比 §4.8 的一维标量弱导数 $\int_0^T \phi'(t)u(t)\,dt = -\int_0^T \phi(t)u'(t)\,dt$，把 $\overline{u}(t) \in H_0^1(\Omega) \subset L^2(\Omega) \subset H^{-1}(\Omega)$ 看作取值于 $H^{-1}(\Omega)$ 的曲线，称 $\overline{w} \in L^2(0, T; H^{-1}(\Omega))$ 为 $\overline{u}$ 的**时间弱导数**（记作 $\overline{u}' = \overline{w}$），如果对一切标量测试函数 $\phi \in C_c^\infty(0, T)$ 与空间测试函数 $v \in H_0^1(\Omega)$，均有最直观的标量时间分部积分等式
$$\int_0^T \phi'(t)\,(\overline{u}(t), v)_{L^2}\,dt = -\int_0^T \phi(t)\,\langle \overline{w}(t), v\rangle\,dt.$$
（当 $\overline{u}$ 关于 $t$ 光滑时，这就是普通的一维分部积分；原讲义用差商极限 $\lim_{h\to 0}\frac{\overline{u}(t+h)-\overline{u}(t)}{h}$ 直观介绍，严格处理均以此弱导数定义为准。）

**定义 6.2（抛物型方程的弱解）**：称 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$（其时间弱导数满足 $\overline{u}' \in L^2(0, T; H^{-1}(\Omega))$）为原初边值问题的**弱解**，如果：
1. 对每个 $v \in H_0^1(\Omega)$ 与几乎处处的 $t \in [0, T]$，有
   $$\langle \overline{u}'(t), v\rangle + B[\overline{u}(t), v; t] = (\overline{f}(t), v);$$
2. $\overline{u}(0) = g$。

## 4. 为什么初值条件 $\overline{u}(0) = g$ 有意义？

一个仅属于 $L^2(0, T; H_0^1(\Omega))$ 的函数只在几乎处处的时刻 $t$ 有定义，单点 $t = 0$ 是零测集，怎么能谈 $\overline{u}(0) = g$？

**核心直觉**：对光滑函数，能量变化率公式是 $\frac{d}{dt}\|\overline{u}(t)\|_{L^2}^2 = 2\langle \overline{u}'(t), \overline{u}(t)\rangle$。注意到右端配对恰好**一个吃 $H^{-1}$、一个吃 $H_0^1$**——因此虽然 $\overline{u}$ 与 $\overline{u}'$ 住在两个不对称的空间 $L^2(0, T; H_0^1)$ 与 $L^2(0, T; H^{-1})$ 中，它们配对积分后正好能控住 $\|\overline{u}(t)\|_{L^2}^2$ 的全变差！把 $\overline{u}$ 做时间磨光光滑化、套用这条公式并证明磨光列一致 Cauchy，就一举同时得到：$\overline{u}$ 自动是时间连续的 $L^2$ 曲线（使 $\overline{u}(0)$ 有精确意义），且能量求导公式对弱解依然严格成立。

**引理 6.1（时间连续性与 $L^2$ 能量求导公式；对应 Evans §5.9.2 定理 3）**：设 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$ 且 $\overline{u}' \in L^2(0, T; H^{-1}(\Omega))$。则：
1. 在修改 $[0, T]$ 上一个零测集后，有 $\overline{u} \in C([0, T]; L^2(\Omega))$；
2. 映射 $t \mapsto \|\overline{u}(t)\|_{L^2}^2$ 绝对连续，且对几乎处处的 $t \in [0, T]$ 有 $\dfrac{d}{dt}\|\overline{u}(t)\|_{L^2}^2 = 2\langle\overline{u}'(t), \overline{u}(t)\rangle$（即对一切 $s, t \in [0, T]$ 有 $\|\overline{u}(t)\|_{L^2}^2 - \|\overline{u}(s)\|_{L^2}^2 = 2\int_s^t \langle\overline{u}'(\tau), \overline{u}(\tau)\rangle\,d\tau$）；
3. 存在仅依赖 $T$ 的常数 $C = C(T)$，使得
   $$\max_{0\le t\le T}\|\overline{u}(t)\|_{L^2(\Omega)} \le C(T)\Bigl(\|\overline{u}\|_{L^2(0, T; H_0^1(\Omega))} + \|\overline{u}'\|_{L^2(0, T; H^{-1}(\Omega))}\Bigr).$$

**证明**：分四小步完成。

**第一步：偶反射延拓与时间磨光。** 时间磨光 $(\eta_\varepsilon * \overline{u})(t) = \int_{-\varepsilon}^\varepsilon \eta_\varepsilon(\tau)\overline{u}(t - \tau)\,d\tau$ 在端点 $0,T$ 附近会用到 $[0, T]$ 外的取值，因此先将 $\overline{u}$ 关于端点 $0,T$ 作偶反射延拓到 $(-T, 2T)$（偶反射在端点连续衔接不产生跳变，反射区间上的时间弱导数为 $-\overline{u}'(-t)$ 与 $-\overline{u}'(2T - t)$，仍属于 $L^2(-T, 2T; H^{-1})$），再取时间磨光 $\overline{u}_\varepsilon := \eta_\varepsilon * \overline{u} \in C^\infty([0, T]; H_0^1(\Omega))$。

当 $\varepsilon \to 0^+$ 时，$\overline{u}_\varepsilon \to \overline{u}$ 于 $L^2(0, T; H_0^1(\Omega))$（并沿子列对几乎处处的 $t$ 在 $L^2(\Omega)$ 中收敛），且 $\overline{u}_\varepsilon' \to \overline{u}'$ 于 $L^2(0, T; H^{-1}(\Omega))$。

**第二步：证 $\{\overline{u}_\varepsilon\}$ 在 $C([0, T]; L^2(\Omega))$ 中一致 Cauchy，得结论（1）。** 对光滑曲线 $\overline{u}_\varepsilon, \overline{u}_\delta$，导数 $\overline{u}_\varepsilon' - \overline{u}_\delta'$ 落在 $H_0^1 \subset L^2$ 中，由普通乘积求导与嵌入约定得
$$\begin{aligned}
\frac{d}{dt}\|\overline{u}_\varepsilon - \overline{u}_\delta\|_{L^2}^2
&= 2(\overline{u}_\varepsilon' - \overline{u}_\delta', \overline{u}_\varepsilon - \overline{u}_\delta)_{L^2} \\
&= 2\langle\overline{u}_\varepsilon' - \overline{u}_\delta', \overline{u}_\varepsilon - \overline{u}_\delta\rangle.
\end{aligned}$$
固定一个使 $\overline{u}_\varepsilon(s) \to \overline{u}(s)$ 于 $L^2(\Omega)$ 的时刻 $s \in (0, T)$，从 $s$ 积到任意 $t \in [0, T]$，再套用对偶范数控制 $|\langle\varphi, v\rangle| \le \|\varphi\|_{H^{-1}}\|v\|_{H_0^1} \le \frac{1}{2}\|\varphi\|_{H^{-1}}^2 + \frac{1}{2}\|v\|_{H_0^1}^2$：
$$\begin{aligned}
\|\overline{u}_\varepsilon(t) - \overline{u}_\delta(t)\|_{L^2}^2
&\le \|\overline{u}_\varepsilon(s) - \overline{u}_\delta(s)\|_{L^2}^2 \\
&\quad + \int_0^T\Bigl(\|\overline{u}_\varepsilon' - \overline{u}_\delta'\|_{H^{-1}}^2 + \|\overline{u}_\varepsilon - \overline{u}_\delta\|_{H_0^1}^2\Bigr)\,d\tau.
\end{aligned}$$
右端与 $t$ 无关，两边对 $t \in [0, T]$ 取最大值后随 $\varepsilon, \delta \to 0^+$ 趋于 $0$。因此 $\{\overline{u}_\varepsilon\}$ 在完备空间 $C([0, T]; L^2(\Omega))$ 中一致收敛到某个连续函数 $\widetilde{u} \in C([0, T]; L^2(\Omega))$；它与 $\overline{u}$ 几乎处处相等，即证（1）。

**第三步：过极限得能量求导公式（2）。** 对单个光滑函数 $\overline{u}_\varepsilon$，由微积分基本定理有
$$\|\overline{u}_\varepsilon(t)\|_{L^2}^2 = \|\overline{u}_\varepsilon(s)\|_{L^2}^2 + 2\int_s^t \langle\overline{u}_\varepsilon'(\tau), \overline{u}_\varepsilon(\tau)\rangle\,d\tau.$$
因 $\overline{u}_\varepsilon' \to \overline{u}'$ 于 $L^2(0, T; H^{-1})$ 且 $\overline{u}_\varepsilon \to \overline{u}$ 于 $L^2(0, T; H_0^1)$（均为按范数的强收敛，加减交叉项套 Cauchy–Schwarz 即可过极限），令 $\varepsilon \to 0^+$ 立得（2）。

**第四步：对起点 $s$ 取平均得最大范数估计（3）。** 在（2）中套用对偶范数控制与 Cauchy–Young 不等式，对一切 $s, t \in [0, T]$ 均有
$$\|\overline{u}(t)\|_{L^2}^2 \le \|\overline{u}(s)\|_{L^2}^2 + \int_0^T \|\overline{u}'(\tau)\|_{H^{-1}}^2\,d\tau + \int_0^T \|\overline{u}(\tau)\|_{H_0^1}^2\,d\tau.$$
两边关于 $s \in [0, T]$ 积分后除以 $T$（并利用 $\|\overline{u}(s)\|_{L^2} \le \|\overline{u}(s)\|_{H_0^1}$），立得
$$\|\overline{u}(t)\|_{L^2}^2 \le \left(1 + \frac{1}{T}\right)\|\overline{u}\|_{L^2(0, T; H_0^1)}^2 + \|\overline{u}'\|_{L^2(0, T; H^{-1})}^2,$$
对 $t \in [0, T]$ 取最大值再开方即证（3）（可取 $C(T) = \sqrt{1 + 1/T}$）。$\square$

---

# 6.3 双线性型估计与弱解的唯一性

## 整体思路：从热方程的能量递减出发，为什么需要引理 6.3 和命题 6.4？

本节要证明线性抛物方程**弱解的唯一性**（定理 6.2）——按线性性把两个解相减，问题归结为：当源项 $f = 0$、初值 $g = 0$ 且边值 $u|_{\partial\Omega} = 0$ 时，必有 $u \equiv 0$。

**先看最熟悉的热方程 $u_t - \Delta u = 0$（光滑解）怎么做**：方程两边乘以 $u$ 并在 $\Omega$ 上积分，对 $-\Delta u\cdot u$ 分部积分（边界项因 $u|_{\partial\Omega} = 0$ 消失），立刻得到总 $L^2$-能量的变化率：
$$\frac{1}{2}\frac{d}{dt}\int_\Omega u^2\,dx + \int_\Omega |\nabla u|^2\,dx = 0 \implies \frac{d}{dt}\|u(t)\|_{L^2}^2 = -2\|\nabla u(t)\|_{L^2}^2 \le 0.$$
也就是说，热传导中总能量只减不增；初值为零（$\|u(0)\|_{L^2}^2 = 0$），能量就只能永远是零，故 $u \equiv 0$。

**现在把热方程推广到本章的一般线性抛物弱解 $u_t + Lu = 0$，恰好出现两个新问题——本节的引理 6.3 与命题 6.4 正是逐一解决这两个问题**：

1. **新问题 1（一般算子 $L$ 取代 $-\Delta$）$\longrightarrow$ 引理 6.3**：在热方程里，$\int_\Omega (-\Delta u)u\,dx = \int_\Omega |\nabla u|^2\,dx$ 永远非负；换成一般算子 $Lu = -\operatorname{div}(A\nabla u) + b\cdot\nabla u + cu$ 后，分部积分一次得到的是对角能量 $B[u, u; t] = \int_\Omega \bigl((A\nabla u)\cdot\nabla u + (b\cdot\nabla u)u + c u^2\bigr)\,dx$。它的扩散主部 $(A\nabla u)\cdot\nabla u \ge \theta|\nabla u|^2$ 依然像热方程一样耗散能量，但低阶项 $b\cdot\nabla u + cu$ 可能是负的，会往系统里注入能量！

   **引理 6.3(2)（Gårding 不等式）** 证明：低阶项最多只把能量往下拉 $-\gamma\|u\|_{L^2}^2$，即 $B[u, u; t] \ge \beta\|u\|_{H_0^1}^2 - \gamma\|u\|_{L^2}^2$。于是即便能量不再单调递减，增长速率也至多是指数级 $\frac{d}{dt}\|u(t)\|_{L^2}^2 \le 2\gamma\|u(t)\|_{L^2}^2$——初值为零时，由 Gronwall 不等式它依然只能恒为零！*(同时，引理 6.3(1) 给出上界 $|B[u, v; t]| \le M\|u\|_{H_0^1}\|v\|_{H_0^1}$，用于下面命题 6.4 的连续泛函逼近，以及 §6.4 控住 $\overline{u}_m'$。)*

2. **新问题 2（弱解不能逐点代入随时间变化的 $\overline{u}(t)$）$\longrightarrow$ 命题 6.4**：上面的能量法需要把测试函数取成解本身 $v = \overline{u}(t)$，再对时间从 $0$ 积到 $t$。但弱解定义（定义 6.2）只保证“对每个**不随时间变化**的固定 $v \in H_0^1(\Omega)$，等式在 $[0, T]$ 除一个依赖 $v$ 的零测集外成立”；当 $t$ 变化时 $\overline{u}(t)$ 取遍不可数多个函数，不能直接逐点代入。**命题 6.4** 借助可数正交基与引理 6.3(1) 的有界性，把弱方程升级为对**一切随时间变化的测试函数 $\overline{v} \in L^2(0, T; H_0^1(\Omega))$** 成立的时间积分等式。

3. **合龙证唯一性 $\longrightarrow$ 定理 6.2**：在命题 6.4 中合法代入 $\overline{v}(s) = \mathbf{1}_{[0, t]}(s)\overline{u}(s)$，左边时间导数积分由能量求导公式（引理 6.1(2)）化为 $\frac{1}{2}\|\overline{u}(t)\|_{L^2}^2$，空间项由 Gårding 不等式（引理 6.3(2)）给出下界 $-\gamma\int_0^t \|\overline{u}(s)\|_{L^2}^2\,ds$，套 Gronwall 不等式立得 $\overline{u} \equiv 0$。

---

## 1. 双线性型的有界性与 Gårding 不等式

回忆 §6.2：$B[u, v; t]$ 就是把 $\int_\Omega (Lu)v\,dx$ 分部积分一次后的表达式——本质上是**带正定权矩阵 $A$ 的梯度内积 $\int_\Omega (A\nabla u)\cdot\nabla v\,dx$（热方程下即 $\int_\Omega \nabla u\cdot\nabla v\,dx$），再叠加两个低阶项**：
$$B[u, v; t] = \int_\Omega \Bigl((A\nabla u)\cdot\nabla v + (b\cdot\nabla u)\,v + c\,u v\Bigr)\,dx,$$
其中 $H_0^1$ 范数满足 $\|h\|_{H_0^1}^2 = \|h\|_{L^2}^2 + \|\nabla h\|_{L^2}^2$（故 $\|h\|_{L^2}$ 与每个偏导数 $\|h_{x_i}\|_{L^2} \le \|\nabla h\|_{L^2}$ 均不超过 $\|h\|_{H_0^1}$）。

用最简原型一眼看清引理 6.3 究竟在说什么：
- 在标准热方程（$B[u, v] = \int_\Omega \nabla u\cdot\nabla v\,dx$）中，Cauchy–Schwarz 立刻给出上界 $|B[u, v]| \le \|\nabla u\|_{L^2}\|\nabla v\|_{L^2} \le \|u\|_{H_0^1}\|v\|_{H_0^1}$，而对角能量 $B[u, u] = \|\nabla u\|_{L^2}^2$ 天然非负；
- 在一维变系数热方程（$B[u, v] = \int_0^1 a(x) u_x v_x\,dx$，$a \ge \theta > 0$）中，对角能量 $B[u, u] = \int_0^1 a|u_x|^2\,dx \ge \theta\|u_x\|_{L^2}^2$ 同样保持正定；
- **引理 6.3 做的事，就是把这两条最直白的性质推广到带低阶项 $(b\cdot\nabla u + cu)$ 的一般一致椭圆算子 $L$**：上界照样受 $\|u\|_{H_0^1}\|v\|_{H_0^1}$ 控制；下界中扩散主部依然保住一半正能量 $\frac{\theta}{2}\|u\|_{H_0^1}^2$，低阶项带来的负面扰动全部被归拢到一个 $-\gamma\|u\|_{L^2}^2$ 里。

**引理 6.3（双线性型的有界性与 Gårding 不等式）**：在 §6.1 假设下（一致椭圆常数 $\theta > 0$，系数 $a_{ij}, b_i, c \in L^\infty(\Omega_T)$），存在与 $t$ 无关的常数 $M > 0$ 与 $\beta > 0,\ \gamma \ge 0$，使得对几乎处处的 $t \in [0, T]$ 与一切 $u, v \in H_0^1(\Omega)$：
1. **有界性（上界）**：$|B[u, v; t]| \le M\|u\|_{H_0^1}\|v\|_{H_0^1}$；
2. **Gårding 不等式（下界）**：$B[u, u; t] \ge \beta\|u\|_{H_0^1}^2 - \gamma\|u\|_{L^2}^2$。

**证明**：记系数的一致上界为 $A_\infty := \max_{i, j}\|a_{ij}\|_{L^\infty}$、$B_\infty := \max_i\|b_i\|_{L^\infty}$、$C_\infty := \|c\|_{L^\infty}$。

**（1）有界性（上界）**：思路很直接——把三项里的系数 $a_{ij}, b_i, c$ 各自提取出 $L^\infty$ 上界，剩下的导数与函数乘积全部用 Cauchy–Schwarz 不等式放大成 $L^2$ 范数乘积，再统一放大成 $H_0^1$ 范数。逐项计算：
- 二阶项（共 $d^2$ 项）：每项 $\left|\int_\Omega a_{ij} u_{x_i} v_{x_j}\,dx\right| \le A_\infty\|u_{x_i}\|_{L^2}\|v_{x_j}\|_{L^2} \le A_\infty\|\nabla u\|_{L^2}\|\nabla v\|_{L^2}$，求和不超过 $d^2 A_\infty\|\nabla u\|_{L^2}\|\nabla v\|_{L^2}$；
- 一阶项（共 $d$ 项）：每项 $\left|\int_\Omega b_i u_{x_i} v\,dx\right| \le B_\infty\|u_{x_i}\|_{L^2}\|v\|_{L^2} \le B_\infty\|\nabla u\|_{L^2}\|v\|_{L^2}$，求和不超过 $d B_\infty\|\nabla u\|_{L^2}\|v\|_{L^2}$；
- 零阶项：$\left|\int_\Omega c u v\,dx\right| \le C_\infty\|u\|_{L^2}\|v\|_{L^2}$。

将三项相加，并利用 $\|\nabla u\|_{L^2}, \|u\|_{L^2} \le \|u\|_{H_0^1}$（对 $v$ 同理），立得
$$|B[u, v; t]| \le \bigl(d^2 A_\infty + d B_\infty + C_\infty\bigr)\|u\|_{H_0^1}\|v\|_{H_0^1} =: M\|u\|_{H_0^1}\|v\|_{H_0^1}.$$

**（2）Gårding 不等式（下界）**：核心直觉是**二阶椭圆主部提供正能量 $+\theta\|\nabla u\|_{L^2}^2$，低阶项（$b_i, c$）可能带负号捣乱，但一阶交叉项可以把梯度部分以小系数丢回主部吸收掉，代价只是在低阶项 $\|u\|_{L^2}^2$ 里多扣一点**。具体分三步：

1. **分离正主部与负扰动**：对 $B[u, u; t]$，二阶主部由一致椭圆性直接给出正下界 $\int_\Omega \sum_{i,j} a_{ij} u_{x_i} u_{x_j}\,dx \ge \theta\|\nabla u\|_{L^2}^2$；一阶项与零阶项则按（1）中的估计取最坏负界，得
   $$B[u, u; t] \ge \theta\|\nabla u\|_{L^2}^2 - d B_\infty\|\nabla u\|_{L^2}\|u\|_{L^2} - C_\infty\|u\|_{L^2}^2.$$
2. **用带参数 Cauchy–Young 吸收交叉项**：套用 $pq \le \varepsilon p^2 + \frac{1}{4\varepsilon}q^2$（取 $p = \|\nabla u\|_{L^2}$、$q = d B_\infty\|u\|_{L^2}$），刻意选取 $\varepsilon = \frac{\theta}{2}$——把交叉项里的 $\|\nabla u\|_{L^2}^2$ 丢回主部吃掉一半正能量（保留另一半 $\frac{\theta}{2}\|\nabla u\|_{L^2}^2$），代价是 $\|u\|_{L^2}^2$ 前多扣 $\frac{d^2 B_\infty^2}{2\theta}$（修正原讲义漏平方的笔误）：
   $$\begin{aligned}
   B[u, u; t]
   &\ge \left(\theta - \frac{\theta}{2}\right)\|\nabla u\|_{L^2}^2 - \left(C_\infty + \frac{d^2 B_\infty^2}{2\theta}\right)\|u\|_{L^2}^2 \\
   &= \frac{\theta}{2}\|\nabla u\|_{L^2}^2 - \left(C_\infty + \frac{d^2 B_\infty^2}{2\theta}\right)\|u\|_{L^2}^2.
   \end{aligned}$$
3. **加减一项配成完整 $H_0^1$ 范数**：因为 $\|u\|_{H_0^1}^2 = \|\nabla u\|_{L^2}^2 + \|u\|_{L^2}^2$，直接把 $\frac{\theta}{2}\|\nabla u\|_{L^2}^2$ 改写成 $\frac{\theta}{2}\|u\|_{H_0^1}^2 - \frac{\theta}{2}\|u\|_{L^2}^2$（这样一步到位，连 Poincaré 不等式都用不着）：
   $$\begin{aligned}
   B[u, u; t]
   &\ge \frac{\theta}{2}\|u\|_{H_0^1}^2 - \left(C_\infty + \frac{d^2 B_\infty^2}{2\theta} + \frac{\theta}{2}\right)\|u\|_{L^2}^2 \\
   &=: \beta\|u\|_{H_0^1}^2 - \gamma\|u\|_{L^2}^2. \quad \square
   \end{aligned}$$

*(用途提示：本节证唯一性时直接丢去非负的 $\beta\|u\|_{H_0^1}^2$，只需 $B[u, u; t] \ge -\gamma\|u\|_{L^2}^2$；下一节 §6.4 证存在性时则保留 $\beta\|u\|_{H_0^1}^2$ 来控住梯度能量 $\int_0^T \|\overline{u}_m\|_{H_0^1}^2\,dt$。)*

---

## 2. 升级到时间积分弱方程与唯一性定理

**命题 6.4（时间积分形式的弱方程）**：若 $\overline{u}$ 是弱解，则对一切随时间变化的测试函数 $\overline{v} \in L^2(0, T; H_0^1(\Omega))$ 均有
$$\int_0^T \Bigl(\langle\overline{u}'(t), \overline{v}(t)\rangle + B[\overline{u}(t), \overline{v}(t); t]\Bigr)\,dt = \int_0^T (\overline{f}(t), \overline{v}(t))\,dt$$
（修正原讲义右端误将 $\overline{v}(t)$ 写作 $\overline{u}(t)$ 的笔误）。

**证明**：思路是三步标准逼近——先对**有限基组合**直接成立（只用到可数个固定基元，绕开不可数个零测集障碍）$\to$ 证两端之差是连续线性泛函 $\to$ 稠密逼近推广到任意 $\overline{v} \in L^2(0, T; H_0^1(\Omega))$。

1. **对有限基组合成立**：取可分 Hilbert 空间 $H_0^1(\Omega)$ 的可数标准正交基 $\{w_k\}_{k=1}^\infty$。对每个固定的基元 $w_k$，弱解定义（定义 6.2）的等式在 $[0, T]$ 上几乎处处成立；两边乘以任意标量函数 $h_k \in C_c^\infty(0, T)$ 并在 $[0, T]$ 上积分，再对 $k = 1, \dots, N$ 求和，立知积分等式对一切有限和 $\overline{v}(t) = \sum_{k=1}^N h_k(t)w_k$ 均成立。

2. **证两端之差 $F[\overline{v}]$ 是连续线性泛函**：记等式两端之差为 $F[\overline{v}]$。先对每个时刻 $t$ 分别用对偶范数控制、双线性型的有界性（引理 6.3(1)）与 Cauchy–Schwarz 不等式，再对时间 $t \in [0, T]$ 套一次 Cauchy–Schwarz 不等式：
   $$\begin{aligned}
   |F[\overline{v}]|
   &\le \int_0^T \Bigl(\|\overline{u}'(t)\|_{H^{-1}} + M\|\overline{u}(t)\|_{H_0^1} + \|\overline{f}(t)\|_{L^2}\Bigr)\|\overline{v}(t)\|_{H_0^1}\,dt \\
   &\le C\,\|\overline{v}\|_{L^2(0, T; H_0^1)},
   \end{aligned}$$
   其中 $C := \|\overline{u}'\|_{L^2(0, T; H^{-1})} + M\|\overline{u}\|_{L^2(0, T; H_0^1)} + \|\overline{f}\|_{L^2(0, T; L^2)} < \infty$（修正原讲义误用静态范数 $\|\cdot\|_{H_0^1(\Omega)}$ 的笔误）。

3. **稠密逼近收尾**：任取 $\overline{v} \in L^2(0, T; H_0^1(\Omega))$，按正交基展开为 $\overline{v}(t) = \sum_{k=1}^\infty c_k(t)w_k$（系数 $c_k(t) = (\overline{v}(t), w_k)_{H_0^1} \in L^2(0, T)$）。先截断到前 $N$ 项，再将每个标量函数 $c_k \in L^2(0, T)$ 用光滑函数 $h_k \in C_c^\infty(0, T)$ 逼近，即得序列 $\overline{v}_n \in \operatorname{span}\{h_k(t)w_k\}$ 满足 $\|\overline{v}_n - \overline{v}\|_{L^2(0, T; H_0^1)} \to 0$。由第 1 步 $F[\overline{v}_n] = 0$ 与第 2 步的连续性，$|F[\overline{v}]| = |F[\overline{v} - \overline{v}_n]| \le C\|\overline{v} - \overline{v}_n\|_{L^2(0, T; H_0^1)} \to 0$，即 $F[\overline{v}] = 0$。$\square$

**定理 6.2（弱解的唯一性）**：线性抛物型初边值问题的弱解至多唯一；等价地，当 $f = 0$ 且 $g = 0$ 时，唯一弱解为 $\overline{u} \equiv 0$。

**证明**：由线性性，取两弱解之差即归结为 $f = 0,\ g = 0$。现在可以把本节开头的三行经典直觉严格落地：

对任意固定 $t \in [0, T]$，在时间积分弱方程（命题 6.4）中取 $\overline{v}(s) := \mathbf{1}_{[0, t]}(s)\overline{u}(s) \in L^2(0, T; H_0^1(\Omega))$，得
$$\int_0^t \langle\overline{u}'(s), \overline{u}(s)\rangle\,ds + \int_0^t B[\overline{u}(s), \overline{u}(s); s]\,ds = 0.$$
第一项由 $L^2$ 能量求导公式（引理 6.1(2)）及 $\overline{u}(0) = 0$ 恰等于 $\frac{1}{2}\|\overline{u}(t)\|_{L^2}^2$；第二项由 Gårding 不等式（引理 6.3(2)，丢去正项 $\beta\|\overline{u}\|_{H_0^1}^2 \ge 0$）满足 $B[\overline{u}, \overline{u}; s] \ge -\gamma\|\overline{u}(s)\|_{L^2}^2$。移项乘以 $2$（补回原讲义遗漏的因子 $2$）：
$$\|\overline{u}(t)\|_{L^2}^2 \le 2\gamma\int_0^t \|\overline{u}(s)\|_{L^2}^2\,ds, \qquad \forall t \in [0, T].$$
令 $E(t) := \int_0^t \|\overline{u}(s)\|_{L^2}^2\,ds$，则 $E'(t) \le 2\gamma E(t)$ 且 $E(0) = 0$，由 Gronwall 不等式得 $E(t) \equiv 0$，进而 $\|\overline{u}(t)\|_{L^2} \equiv 0$，即 $\overline{u} \equiv 0$。$\square$

### 配套习题（HW8 题 1）：变系数热方程的能量收敛估计

**与 §6.2–6.3 理论的精确联系**：本题的一维变系数算子 $L_n w = -\partial_x(a_n\partial_x w)$ 正是本节一般理论最干净的具体特例（$d = 1,\ b = c = 0$，且因 $a_n(x) = 2 + n^{-1}\sin(n^2 x) \ge 1$，一致椭圆常数 $\theta = 1$）：
- 它的双线性型就是最简单的加权梯度内积 $B_n[w, \varphi] = \int_0^1 a_n(x) w_x \varphi_x\,dx$，对角能量 $B_n[w_n, w_n] = \int_0^1 a_n |w_{n,x}|^2\,dx \ge \|\partial_x w_n\|^2$ 正是引理 6.3(2) 的无低阶项特例（$\gamma = 0$）；
- 差函数 $w_n = u_n - v$ 满足的误差方程右端是散度型源项 $F_n = \partial_x\bigl((a_n - 2)\partial_x v\bigr)$——若强行展开求导会因 $a_n' = O(n)$ 而发散，但按 §6.2 的弱形式把它看作 $H^{-1}(0, 1)$ 泛函，配对 $\langle F_n, w_n\rangle = -\int_0^1 (a_n - 2)v_x w_{n,x}\,dx$ 直接受 $\frac{1}{n}\|v_x\|\|w_{n,x}\|$ 控制；
- 于是把误差方程乘以 $w_n$ 积分（$\frac{1}{2}\frac{d}{dt}\|w_n\|^2 + B_n[w_n, w_n] = \langle F_n, w_n\rangle$），恰好就是 §6.3 能量法在带 $H^{-1}$ 源项时的直接应用：从正能量 $B_n[w_n, w_n] \ge \|\partial_x w_n\|^2$ 中划出一半 $\frac{1}{2}\|\partial_x w_n\|^2$，用 Cauchy–Young 吃掉右端交叉项即可！

*(注：本节以下习题均取空间区域 $\Omega = (0, 1)$，并简记 $\|\cdot\| := \|\cdot\|_{L^2(0, 1)}$。)*

**题目**：对 $n \ge 1$，设 $a_n(x) = 2 + n^{-1}\sin(n^2 x)$，$u_n$ 是如下初边值问题的经典解：
$$\begin{cases}
\partial_t u_n = \partial_x(a_n\,\partial_x u_n), & t > 0,\ 0 < x < 1, \\
u_n(t, 0) = u_n(t, 1) = 0, & t > 0, \\
u_n(0, x) = \sin(\pi x), & 0 \le x \le 1.
\end{cases}$$
记 $v(t, x) := e^{-2\pi^2 t}\sin(\pi x)$ 及差函数 $w_n := u_n - v$。
1. 导出 $w_n$ 满足的散度型方程，并证明 $\dfrac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \dfrac{1}{n^2}\|\partial_x v(t)\|^2$。
2. 由此推出：对一切 $t \ge 0$，
   $$\|u_n(t) - v(t)\|^2 + \int_0^t \|\partial_x u_n(s) - \partial_x v(s)\|^2\,ds \le \frac{1 - e^{-4\pi^2 t}}{8n^2}.$$

**解答**：

**(1)** 直接求导可知 $v$ 满足常系数热方程 $\partial_t v = -2\pi^2 v = \partial_x(2\,\partial_x v)$，且具有与 $u_n$ 相同的初边值 $v(t, 0) = v(t, 1) = 0$、$v(0, x) = \sin(\pi x)$。两方程相减并代入 $a_n = 2 + n^{-1}\sin(n^2 x)$，得到 $w_n$ 的散度型方程：
$$\partial_t w_n = \partial_x\bigl(a_n\,\partial_x u_n - 2\,\partial_x v\bigr) = \partial_x\!\left(a_n\,\partial_x w_n + \frac{\sin(n^2 x)}{n}\,\partial_x v\right),$$
同时满足 $w_n(t, 0) = w_n(t, 1) = 0$ 与 $w_n(0, x) = 0$。

将方程两边乘以 $w_n$ 在 $(0, 1)$ 上积分，对右端分部积分（边界项因 $w_n = 0$ 消失）：
$$\frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2 + \int_0^1 a_n(x)|\partial_x w_n|^2\,dx = -\int_0^1 \frac{\sin(n^2 x)}{n}\,\partial_x v\,\partial_x w_n\,dx.$$
由 $n \ge 1$ 有椭圆下界 $a_n(x) \ge 2 - \frac{1}{n} \ge 1$，且 $|\sin(n^2 x)| \le 1$；对右端依次套用 Cauchy–Schwarz 与 Cauchy–Young 不等式（$|ab| \le \frac{1}{2}a^2 + \frac{1}{2}b^2$）：
$$\frac{1}{2}\frac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \frac{1}{n}\|\partial_x v(t)\|\|\partial_x w_n(t)\| \le \frac{1}{2n^2}\|\partial_x v(t)\|^2 + \frac{1}{2}\|\partial_x w_n(t)\|^2.$$
将右端的 $\frac{1}{2}\|\partial_x w_n(t)\|^2$ 移到左端并两边乘以 $2$，立得 $\dfrac{d}{dt}\|w_n(t)\|^2 + \|\partial_x w_n(t)\|^2 \le \dfrac{1}{n^2}\|\partial_x v(t)\|^2$。

**(2)** 利用 $w_n(0) = 0$，将（1）的微分不等式在 $[0, t]$ 上积分得
$$\|w_n(t)\|^2 + \int_0^t \|\partial_x w_n(s)\|^2\,ds \le \frac{1}{n^2}\int_0^t \|\partial_x v(s)\|^2\,ds.$$
直接计算 $\partial_x v(s, x) = \pi e^{-2\pi^2 s}\cos(\pi x)$，结合 $\int_0^1 \cos^2(\pi x)\,dx = \frac{1}{2}$ 得 $\|\partial_x v(s)\|^2 = \frac{\pi^2}{2}e^{-4\pi^2 s}$。代入右端积分即证：
$$\frac{1}{n^2}\int_0^t \frac{\pi^2}{2}e^{-4\pi^2 s}\,ds = \frac{\pi^2}{2n^2}\cdot\frac{1 - e^{-4\pi^2 t}}{4\pi^2} = \frac{1 - e^{-4\pi^2 t}}{8n^2}. \quad \square$$

---

# 6.4 线性方程的存在性：Galerkin 逼近

## 整体思路：从分离变量推广到一般算子，构造弱解的三步路线图

回忆第五章在区间 $(0, \pi)$ 上解热方程 $u_t - u_{xx} = f$ 的**分离变量法**：按特征基 $\sin(kx)$ 展开 $u(t, x) = \sum_{k=1}^\infty d_k(t)\sin(kx)$，每个模态解耦成独立的一阶 ODE $d_k' + k^2 d_k = f_k(t)$。对本章的一般变系数算子 $L$，不同模态之间会互相耦合，没法逐个单独解——**Galerkin 方法**就是分离变量法的自然推广，一共三步：

1. **有限维截断（第 1 节）**：先只取前 $m$ 个特征基张成有限维子空间 $\Omega_m$，把弱方程投影到 $\Omega_m$ 上，化成一个必有唯一解的 $m \times m$ 耦合线性 ODE 组，得到逼近解列 $\overline{u}_m$；
2. **一致能量界（第 2 节，定理 6.5）**：类比 §4.8 变分法先证极小化序列有界才能抽弱极限，这里对 $\overline{u}_m$ 做与 §6.3 同源的能量测试（乘 $\overline{u}_m$ + Gårding 不等式 + Gronwall），证明 $\overline{u}_m$ 在 $L^2_t H_0^1$、$\overline{u}_m'$ 在 $L^2_t H^{-1}$ 中有一致上界（**与维数 $m$ 无关**）；
3. **弱紧性取极限（第 3 节，定理 6.6）**：由 Hilbert 空间的弱序列紧性抽出弱收敛子列与极限 $\overline{u}$，依次验证时间导数、弱方程以及初值 $\overline{u}(0) = g$ 全部成立。

## 1. 有限维投影：把无限维 PDE 化为线性 ODE 组

选取 $-\Delta$ 的 Dirichlet 特征函数列 $\{w_k\}_{k=1}^\infty$（前置工具 4），它**同时是 $L^2(\Omega)$ 的标准正交基，也是 $H_0^1(\Omega)$ 的正交基**。（为什么非要选双正交基？原因将在下面定理 6.5 第三步控住 $\|\overline{u}_m'\|_{H^{-1}}$ 时一目了然。）

记 $\Omega_m := \operatorname{span}\{w_1, \dots, w_m\}$。对每个 $m \ge 1$，寻找形如
$$\overline{u}_m(t) = \sum_{k=1}^m d_m^k(t) w_k$$
的逼近解，要求它满足弱方程在 $\Omega_m$ 上的投影及初始投影条件：
$$\begin{cases}
(\overline{u}_m'(t), w_j) + B[\overline{u}_m(t), w_j; t] = (\overline{f}(t), w_j), & 1 \le j \le m,\ \text{a.e. } t \in [0, T], \\
d_m^j(0) = (g, w_j), & 1 \le j \le m.
\end{cases}$$
初值 $\overline{u}_m(0) = \sum_{k=1}^m (g, w_k)w_k =: \pi_{\Omega_m}g$ 是 $g$ 在 $\Omega_m$ 上的 $L^2$ 正交投影，由勾股定理（Parseval 等式）立有 $\|\overline{u}_m(0)\|_{L^2}^2 = \sum_{k=1}^m (g, w_k)^2 \le \|g\|_{L^2}^2$，且当 $m \to \infty$ 时 $\overline{u}_m(0) \to g$ 于 $L^2(\Omega)$。

记系数向量 $\overline{d}(t) = (d_m^1(t), \dots, d_m^m(t))^{\mathsf{T}}$、矩阵 $B_{jk}(t) := B[w_k, w_j; t]$、右端 $F_j(t) := (\overline{f}(t), w_j)$。（具体看热方程特例 $L = -\Delta$：因 $-\Delta w_k = \lambda_k w_k$，矩阵元 $B[w_k, w_j] = \int_\Omega \nabla w_k\cdot\nabla w_j\,dx = \lambda_k\delta_{kj}$ 退化为对角阵，ODE 组解耦为 $d_k' + \lambda_k d_k = F_k$；对一般算子 $L$，$B(t)$ 就是耦合各模态的刚度矩阵，见本节配套习题 3。）在 $L^2$ 标准正交基下 $(w_k, w_j) = \delta_{kj}$，投影方程直接化为标准一阶线性 ODE 组：
$$\overline{d}'(t) + B(t)\overline{d}(t) = \overline{F}(t), \qquad \overline{d}(0) = \bigl((g, w_1), \dots, (g, w_m)\bigr)^{\mathsf{T}}.$$
因系数矩阵 $B(\cdot) \in L^\infty(0, T)$ 且 $\overline{F} \in L^2(0, T)$，由线性 ODE 的标准存在唯一性理论，对每个 $m \ge 1$ 存在唯一的绝对连续解 $\overline{d}(t)$，从而唯一确定逼近解 $\overline{u}_m$。

## 2. 关于维数 $m$ 一致的能量估计

**定理 6.5（能量估计）**：存在仅依赖 $\Omega, T$ 与 $L$ 的系数（**与 $m$ 无关**）的常数 $C > 0$，使得对一切 $m \ge 1$ 均有
$$\begin{aligned}
\max_{0\le t\le T}\|\overline{u}_m(t)\|_{L^2(\Omega)} &+ \|\overline{u}_m\|_{L^2(0, T; H_0^1(\Omega))} + \|\overline{u}_m'\|_{L^2(0, T; H^{-1}(\Omega))} \\
&\le C\Bigl(\|\overline{f}\|_{L^2(0, T; L^2(\Omega))} + \|g\|_{L^2(\Omega)}\Bigr).
\end{aligned}$$

**证明**：分三步依次控住左端三项——前两步是标准抛物能量法（先 Gronwall 控 $L^2$、再积分控 $H_0^1$），第三步借助双正交基把 $H_0^1$ 估计传给时间导数 $\overline{u}_m'$。

**第一步：建立核心能量不等式，并用 Gronwall 控住 $\max_t \|\overline{u}_m(t)\|_{L^2}$。**
将第 $j$ 条投影方程乘以 $d_m^j(t)$ 并对 $j = 1, \dots, m$ 求和，得到
$$(\overline{u}_m'(t), \overline{u}_m(t)) + B[\overline{u}_m(t), \overline{u}_m(t); t] = (\overline{f}(t), \overline{u}_m(t)).$$
左端第一项即 $\frac{d}{dt}\bigl(\frac{1}{2}\|\overline{u}_m(t)\|_{L^2}^2\bigr)$，第二项套 Gårding 不等式（引理 6.3(2)），右端套 Cauchy–Young 不等式 $|(\overline{f}, \overline{u}_m)| \le \frac{1}{2}\|\overline{f}\|_{L^2}^2 + \frac{1}{2}\|\overline{u}_m\|_{L^2}^2$，合并得**核心能量不等式**：
$$\frac{d}{dt}\left(\frac{1}{2}\|\overline{u}_m(t)\|_{L^2}^2\right) + \beta\|\overline{u}_m(t)\|_{H_0^1}^2 \le \frac{1}{2}\|\overline{f}(t)\|_{L^2}^2 + \left(\frac{1}{2} + \gamma\right)\|\overline{u}_m(t)\|_{L^2}^2.$$
丢去左端非负项 $\beta\|\overline{u}_m\|_{H_0^1}^2$，记 $\eta(t) := \|\overline{u}_m(t)\|_{L^2}^2$、$\xi(t) := \|\overline{f}(t)\|_{L^2}^2$，即得 $\eta'(t) \le (1 + 2\gamma)\eta(t) + \xi(t)$。由 Gronwall 不等式及 $\eta(0) = \|\pi_{\Omega_m}g\|_{L^2}^2 \le \|g\|_{L^2}^2$（修正原讲义漏写 $\|\overline{f}\|_{L^2(0,T;L^2)}$ 平方的笔误）：
$$\max_{0\le t\le T}\|\overline{u}_m(t)\|_{L^2}^2 \le e^{(1 + 2\gamma)T}\left(\|g\|_{L^2}^2 + \|\overline{f}\|_{L^2(0, T; L^2)}^2\right).$$

**第二步：积分核心能量不等式，控住 $\|\overline{u}_m\|_{L^2(0, T; H_0^1)}$。**
将核心能量不等式在 $[0, T]$ 上积分，丢去左端 $\frac{1}{2}\|\overline{u}_m(T)\|_{L^2}^2 \ge 0$ 并代入第一步的上界：
$$\begin{aligned}
\beta\int_0^T \|\overline{u}_m(t)\|_{H_0^1}^2\,dt
&\le \frac{1}{2}\|g\|_{L^2}^2 + \frac{1}{2}\|\overline{f}\|_{L^2(0, T; L^2)}^2 + \left(\frac{1}{2} + \gamma\right)T\max_{0\le t\le T}\|\overline{u}_m(t)\|_{L^2}^2 \\
&\le C_1\left(\|g\|_{L^2}^2 + \|\overline{f}\|_{L^2(0, T; L^2)}^2\right).
\end{aligned}$$

**第三步：利用双正交基控住 $\|\overline{u}_m'\|_{L^2(0, T; H^{-1})}$。**
按 $H^{-1}$ 范数的定义，我们需要对**任意**满足 $\|v\|_{H_0^1} \le 1$ 的 $v \in H_0^1(\Omega)$ 估计 $|\langle \overline{u}_m'(t), v\rangle|$。这里的障碍在于：$\overline{u}_m$ 只对落在有限维空间 $\Omega_m$ 里的测试函数满足投影方程，对一般的 $v \in H_0^1(\Omega)$ 并不能直接代方程！

破解方法是把 $v$ 按 $L^2$-正交分解为 $v = v_1 + v_2$，其中 $v_1 := \sum_{k=1}^m (v, w_k)_{L^2}w_k \in \Omega_m$、$v_2 := v - v_1 \perp_{L^2} \Omega_m$。此时 $\overline{u}_m'(t) \in \Omega_m$ 与 $v_2$ 在 $L^2$ 中正交，故 $\langle\overline{u}_m'(t), v\rangle = (\overline{u}_m'(t), v_1)$ 可以代进投影方程！但代完之后出现的是 $\|v_1\|_{H_0^1}$——**这正是前面必须选用 $-\Delta$ 双正交特征基的原因**：对每个 $1 \le j \le m$，分部积分配 $-\Delta w_j = \lambda_j w_j$ 立得
$$(v_2, w_j)_{H_0^1} = (v_2, w_j)_{L^2} + (v_2, -\Delta w_j)_{L^2} = (1 + \lambda_j)(v_2, w_j)_{L^2} = 0,$$
故 $v_2$ 与 $v_1$ 在 $H_0^1(\Omega)$ 中也正交，由勾股定理立刻有 $\|v_1\|_{H_0^1} \le \|v\|_{H_0^1} \le 1$！

于是代入投影方程并用双线性型的有界性（引理 6.3(1)；修正原讲义把 $v_1$ 误写为 $v$ 以及多写平方的笔误）：
$$\begin{aligned}
|\langle\overline{u}_m'(t), v\rangle|
&= |(\overline{u}_m'(t), v_1)| = \bigl|(\overline{f}(t), v_1) - B[\overline{u}_m(t), v_1; t]\bigr| \\
&\le \bigl(\|\overline{f}(t)\|_{L^2} + M\|\overline{u}_m(t)\|_{H_0^1}\bigr)\|v_1\|_{H_0^1} \le C_2\bigl(\|\overline{f}(t)\|_{L^2} + \|\overline{u}_m(t)\|_{H_0^1}\bigr).
\end{aligned}$$
对一切 $\|v\|_{H_0^1} \le 1$ 取上确界得 $\|\overline{u}_m'(t)\|_{H^{-1}} \le C_2(\|\overline{f}(t)\|_{L^2} + \|\overline{u}_m(t)\|_{H_0^1})$；两边平方在 $[0, T]$ 上积分，代入第二步上界即得第三项估计。合并三步开方即证。$\square$

## 3. 弱紧性取极限：弱解的存在性

**定理 6.6（线性抛物型方程弱解的存在性）**：在 §6.1 假设下，初边值问题存在弱解（结合定理 6.2 即存在唯一弱解）。

**证明**：按路线图分三步完成——抽弱收敛子列并核对时间导数、验证弱方程、验证初值。

**第一步：提取弱收敛子列并核对 $\overline{w} = \overline{u}'$。**
由能量估计（定理 6.5），$\{\overline{u}_m\}$ 在可分 Hilbert 空间 $L^2(0, T; H_0^1(\Omega))$ 中有界，$\{\overline{u}_m'\}$ 在 $L^2(0, T; H^{-1}(\Omega))$ 中有界。由 Hilbert 空间的弱序列紧性（§4.8 定理 4.27），存在子列（仍记为 $\overline{u}_m$）以及 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$、$\overline{w} \in L^2(0, T; H^{-1}(\Omega))$，使得
$$\overline{u}_m \rightharpoonup \overline{u} \quad (\text{于 } L^2(0, T; H_0^1)), \qquad \overline{u}_m' \rightharpoonup \overline{w} \quad (\text{于 } L^2(0, T; H^{-1})).$$

核对 $\overline{w}$ 确为 $\overline{u}$ 的时间弱导数：对任意 $\phi \in C_c^\infty(0, T)$ 与 $v \in H_0^1(\Omega)$，在等式 $\int_0^T \phi'(t)(\overline{u}_m(t), v)_{L^2}\,dt = -\int_0^T \phi(t)\langle\overline{u}_m'(t), v\rangle\,dt$ 中，两端分别是 $L^2(0, T; H_0^1)$ 与 $L^2(0, T; H^{-1})$ 上的连续线性泛函；令 $m \to \infty$ 即得 $\int_0^T \phi'(\overline{u}, v)_{L^2}\,dt = -\int_0^T \phi\langle\overline{w}, v\rangle\,dt$，故 $\overline{w} = \overline{u}'$。由时间连续性引理（引理 6.1），修改零测集后 $\overline{u} \in C([0, T]; L^2(\Omega))$。

**第二步：验证极限 $\overline{u}$ 满足弱方程。**
固定正整数 $N$，取有限基测试函数 $\overline{v}(t) = \sum_{k=1}^N d^k(t)w_k$（$d^k \in C^1[0, T]$）。对一切 $m \ge N$，将第 $k$ 条投影方程乘以 $d^k(t)$ 求和并在 $[0, T]$ 上积分，得
$$\int_0^T \Bigl(\langle\overline{u}_m'(t), \overline{v}(t)\rangle + B[\overline{u}_m(t), \overline{v}(t); t]\Bigr)\,dt = \int_0^T (\overline{f}(t), \overline{v}(t))\,dt.$$
固定 $\overline{v}$ 时，左端两项分别是 $L^2(0, T; H^{-1})$ 与 $L^2(0, T; H_0^1)$ 上的连续线性泛函（后者由双线性型的有界性（引理 6.3(1)）保证），因此令 $m \to \infty$ 直接过弱极限得
$$\int_0^T \Bigl(\langle\overline{u}'(t), \overline{v}(t)\rangle + B[\overline{u}(t), \overline{v}(t); t]\Bigr)\,dt = \int_0^T (\overline{f}(t), \overline{v}(t))\,dt.$$
同命题 6.4 的稠密性论证，上式推广至一切 $\overline{v} \in L^2(0, T; H_0^1(\Omega))$。特别地，取 $\overline{v}(t) = \phi(t)v$（$\phi \in C_c^\infty(0, T),\ v \in H_0^1$）并由一维 $L^1_{\mathrm{loc}}$ 变分法基本引理（§4.8 引理 4.25 推广），立得 $\langle\overline{u}'(t), v\rangle + B[\overline{u}(t), v; t] = (\overline{f}(t), v)$ 对几乎处处的 $t \in [0, T]$ 成立。

**第三步：验证初值 $\overline{u}(0) = g$。**
上面验证弱方程时只用到了内部测试，还看不出端点 $t = 0$ 的取值。为了让边界值 $\overline{u}(0)$ 显露出来，对每个基元 $w_k$（$k \ge 1$），取在 $t = 0$ 处等于 $w_k$、在 $t = T$ 处为零的最简线性测试函数 $\overline{v}(t) := \bigl(1 - \frac{t}{T}\bigr)w_k$（故 $\overline{v}'(t) = -\frac{1}{T}w_k$）。把能量求导公式（引理 6.1(2)）套到 $\overline{u} + \overline{v}$ 与 $\overline{u} - \overline{v}$ 相减，得时间分部积分：
$$\int_0^T \langle\overline{u}'(t), \overline{v}(t)\rangle\,dt = \underbrace{(\overline{u}(T), \overline{v}(T))}_{= 0} - (\overline{u}(0), w_k) - \int_0^T (\overline{u}(t), \overline{v}'(t))\,dt.$$
分别代入极限弱方程与 Galerkin 方程（$m \ge k$）：
$$\begin{aligned}
\int_0^T \Bigl(-(\overline{u}(t), \overline{v}'(t)) + B[\overline{u}(t), \overline{v}(t); t]\Bigr)\,dt &= \int_0^T (\overline{f}(t), \overline{v}(t))\,dt + (\overline{u}(0), w_k), \\
\int_0^T \Bigl(-(\overline{u}_m(t), \overline{v}'(t)) + B[\overline{u}_m(t), \overline{v}(t); t]\Bigr)\,dt &= \int_0^T (\overline{f}(t), \overline{v}(t))\,dt + (\overline{u}_m(0), w_k).
\end{aligned}$$
在第二式中令 $m \to \infty$：左端由弱收敛 $\overline{u}_m \rightharpoonup \overline{u}$ 收敛到第一式左端；右端由正交投影 $\overline{u}_m(0) = \pi_{\Omega_m}g \to g$ 于 $L^2(\Omega)$ 收敛到 $\int_0^T(\overline{f}, \overline{v})\,dt + (g, w_k)$。两式相减得 $(\overline{u}(0) - g, w_k) = 0$（$\forall k \ge 1$）。因 $\{w_k\}$ 是 $L^2(\Omega)$ 的标准正交基，立得 $\overline{u}(0) = g$。$\square$

### 配套习题（HW8 题 3）：Galerkin 逼近的定量收敛速率

**与 §6.4 理论的精确联系**：本题取区间 $(0, 1)$ 上的算子 $Lu = -u_{xx} - 2\cos(\pi x)u$（对应的双线性型为 $B[u, v] = \int_0^1 (u_x v_x - 2\cos(\pi x)uv)\,dx$）与 $-\partial_{xx}$ 的正弦特征基 $\{\sin(k\pi x)\}$（即前置工具 4 的一维原型），完整演练 §6.4 的 Galerkin 投影 ODE 组（这里矩阵 $B$ 是三对角矩阵，只耦合最近邻模态 $d_{k\pm 1}$）、$u_m$ 的一致 $L^2_t H_0^1$ 能量估计（定理 6.5 前两步），并进一步利用显式高频残差把 §6.4 的弱收敛推进到定量的二阶收敛率 $O\bigl(\frac{1}{m(m + 1)}\bigr)$。

**题目**：设 $u$ 是初边值问题（可假设 $u$ 光滑）
$$\begin{cases}
u_t - u_{xx} = 2\cos(\pi x)u, & 0 < x < 1,\ t > 0, \\
u(t, 0) = u(t, 1) = 0, \\
u(0, x) = \sin(\pi x)
\end{cases}$$
的经典解。对 $m \ge 2$，设 $u_m(t, x) = \sum_{k=1}^m d_k(t)\sin(k\pi x)$（$u_m(0, x) = \sin(\pi x)$）为其 Galerkin 逼近（仍记 $\|\cdot\| := \|\cdot\|_{L^2(0, 1)}$）。
1. 导出系数方程 $d_k' + (k\pi)^2 d_k = d_{k-1} + d_{k+1}$（$1 \le k \le m$，约定 $d_0 = d_{m+1} = 0$），并确定初值 $d_k(0)$。
2. 证明对 $2 \le k \le m$ 有 $d_k^{(j)}(0) = 0$（$0 \le j < k - 1$）及 $d_k^{(k-1)}(0) = 1$，进而 $d_k(t) = \dfrac{t^{k-1}}{(k - 1)!} + O(t^k)$（$t \downarrow 0$）。
3. 定义余项 $R_m := (u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m$，证明精确恒等式 $R_m(t, x) = -d_m(t)\sin((m + 1)\pi x)$。
4. 证明 $\dfrac{1}{2}\dfrac{d}{dt}\|u_m(t)\|^2 + \|\partial_x u_m(t)\|^2 \le 2\|u_m(t)\|^2$，并推出对任意 $T > 0$ 存在与 $m$ 无关的常数 $C_T$ 使 $\int_0^T m^2|d_m(t)|^2\,dt \le C_T$。
5. 对任意满足 $z(0) = z(1) = 0$ 的 $z \in C^\infty([0, 1])$，证明 $\left|\int_0^1 z(x)\sin((m + 1)\pi x)\,dx\right| \le \dfrac{1}{\sqrt{2}\pi(m + 1)}\|z_x\|$；取 $z = u - u_m$ 推出存在与 $m$ 无关的常数 $C_T$ 使 $\max_{0\le t\le T}\|u(t) - u_m(t)\| \le \dfrac{C_T}{m(m + 1)}$。

**解答**：

**(1)** 记正交基 $\phi_k(x) := \sin(k\pi x)$（满足 $\int_0^1 \phi_k\phi_j\,dx = \frac{1}{2}\delta_{kj}$）。由积化和差 $2\cos(\pi x)\sin(k\pi x) = \sin((k + 1)\pi x) + \sin((k - 1)\pi x)$（约定 $\sin 0 = 0$），重排求和指标（并记 $d_0 = d_{m+1} = 0$）得
$$2\cos(\pi x)u_m(t, x) = \sum_{k=1}^m (d_{k-1} + d_{k+1})\sin(k\pi x) + d_m(t)\sin((m + 1)\pi x).$$
而 $(u_m)_t - (u_m)_{xx} = \sum_{k=1}^m \bigl(d_k' + (k\pi)^2 d_k\bigr)\sin(k\pi x)$。将 Galerkin 投影方程对每个 $\sin(k\pi x)$（$1 \le k \le m$）作 $L^2(0, 1)$ 内积（因 $\sin((m + 1)\pi x)$ 与前 $m$ 个基函数正交），立得 $d_k' + (k\pi)^2 d_k = d_{k-1} + d_{k+1}$。由 $u_m(0, x) = \sin(\pi x)$ 得初值 $d_1(0) = 1$，$d_k(0) = 0$（$2 \le k \le m$）。

**(2)** 常系数线性 ODE 组的解光滑（$d_k \in C^\infty$）。对 $j \ge 0$ 归纳证明：“对 $j + 2 \le k \le m$ 有 $d_k^{(j)}(0) = 0$，且当 $j + 1 \le m$ 时 $d_{j+1}^{(j)}(0) = 1$”。
- $j = 0$ 即（1）中的初值条件。
- 设对 $j$ 成立。将 ODE 求 $j$ 阶导数并于 $t = 0$ 取值，得 $d_k^{(j+1)}(0) = d_{k-1}^{(j)}(0) + d_{k+1}^{(j)}(0) - (k\pi)^2 d_k^{(j)}(0)$。当 $k \ge j + 3$ 时右端三项下标均 $\ge j + 2$，由归纳假设全为 $0$；当 $k = j + 2 \le m$ 时右端依次为 $d_{j+1}^{(j)}(0) + 0 - 0 = 1$（$k = m$ 时因 $d_{m+1} \equiv 0$ 同样成立）。

归纳完成。由此对每个 $2 \le k \le m$，由 $d_k$ 在 $t = 0$ 处的 Taylor 展开立得 $d_k(t) = \dfrac{t^{k-1}}{(k - 1)!} + O(t^k)$（$t \downarrow 0$）。

**(3)** 将（1）中的两个展开式直接相减，前 $m$ 项由系数方程完全抵消，立得 $R_m(t, x) = -d_m(t)\sin((m + 1)\pi x)$。

**(4)** 在 $(u_m)_t - (u_m)_{xx} - 2\cos(\pi x)u_m = R_m$ 两边乘以 $u_m$ 并在 $(0, 1)$ 上积分。因 $R_m$ 与 $u_m \in \operatorname{span}\{\sin(k\pi x)\}_{k=1}^m$ 正交，右端为 $0$；对二阶项分部积分并利用 $|2\cos(\pi x)| \le 2$ 得
$$\frac{1}{2}\frac{d}{dt}\|u_m(t)\|^2 + \|\partial_x u_m(t)\|^2 = \int_0^1 2\cos(\pi x)u_m^2\,dx \le 2\|u_m(t)\|^2.$$
丢去 $\|\partial_x u_m\|^2 \ge 0$ 得 $\frac{d}{dt}\|u_m\|^2 \le 4\|u_m\|^2$，由 Gronwall 不等式（前置工具 1）及 $\|u_m(0)\|^2 = \int_0^1 \sin^2(\pi x)\,dx = \frac{1}{2}$，得 $\|u_m(t)\|^2 \le \frac{1}{2}e^{4t}$。将该微分不等式在 $[0, T]$ 上积分，得
$$\int_0^T \|\partial_x u_m(t)\|^2\,dt \le \frac{1}{2}\|u_m(0)\|^2 + 2\int_0^T \frac{1}{2}e^{4t}\,dt = \frac{1}{4}e^{4T}.$$
另一方面，$\partial_x u_m(t, x) = \sum_{k=1}^m k\pi d_k(t)\cos(k\pi x)$，因 $\{\cos(k\pi x)\}_{k=1}^m$ 两两正交且 $\|\cos(k\pi\cdot)\|^2 = \frac{1}{2}$，由 Parseval 等式有 $\|\partial_x u_m(t)\|^2 = \frac{1}{2}\sum_{k=1}^m (k\pi)^2|d_k(t)|^2 \ge \frac{\pi^2}{2}m^2|d_m(t)|^2$。在 $[0, T]$ 上积分即得 $\int_0^T m^2|d_m(t)|^2\,dt \le \dfrac{e^{4T}}{2\pi^2} =: C_T^{(1)}$（与 $m$ 无关）。

**(5)** 对满足 $z(0) = z(1) = 0$ 的 $z \in C^\infty([0, 1])$，分部积分（边界项消失）并套 Cauchy–Schwarz 不等式（利用 $\|\cos((m + 1)\pi\cdot)\| = \frac{1}{\sqrt{2}}$）：
$$\left|\int_0^1 z(x)\sin((m + 1)\pi x)\,dx\right| = \left|\frac{1}{(m + 1)\pi}\int_0^1 z_x(x)\cos((m + 1)\pi x)\,dx\right| \le \frac{1}{\sqrt{2}\pi(m + 1)}\|z_x\|.$$
令误差 $z := u - u_m$，则 $z(t, 0) = z(t, 1) = 0$、$z(0, x) = 0$，且由（3）满足 $z_t - z_{xx} - 2\cos(\pi x)z = -R_m = d_m(t)\sin((m + 1)\pi x)$。两边乘以 $z$ 积分并分部积分，再依次套用刚证的估计与 Cauchy–Young 不等式（$ab \le a^2 + \frac{1}{4}b^2$）：
$$\frac{1}{2}\frac{d}{dt}\|z\|^2 + \|z_x\|^2 \le 2\|z\|^2 + \frac{|d_m(t)|}{\sqrt{2}\pi(m + 1)}\|z_x\| \le 2\|z\|^2 + \|z_x\|^2 + \frac{|d_m(t)|^2}{8\pi^2(m + 1)^2}.$$
消去 $\|z_x\|^2$ 后乘以 $2$，得 $\frac{d}{dt}\|z(t)\|^2 \le 4\|z(t)\|^2 + \frac{|d_m(t)|^2}{4\pi^2(m + 1)^2}$。由 Gronwall 不等式（前置工具 1）、$z(0) = 0$ 与（4）的一致界，对一切 $t \in [0, T]$：
$$\|z(t)\|^2 \le e^{4T}\int_0^T \frac{|d_m(s)|^2}{4\pi^2(m + 1)^2}\,ds \le \frac{e^{4T}C_T^{(1)}}{4\pi^2 m^2(m + 1)^2} = \frac{e^{8T}}{8\pi^4 m^2(m + 1)^2}.$$
对 $t \in [0, T]$ 取最大值并开方，即得 $\max_{0\le t\le T}\|u(t) - u_m(t)\| \le \dfrac{C_T}{m(m + 1)}$（取 $C_T = \dfrac{e^{4T}}{2\sqrt{2}\pi^2}$，与 $m$ 无关）。$\square$

---

# 6.5 半线性抛物方程的存在性：Banach 不动点法

## 整体思路：把线性求解器封装成黑盒，短时压缩 + 逐段拼接

现在考虑带非线性反应项的半线性抛物型初边值问题：
$$\begin{cases}
u_t + Lu = f(u), & (t, x) \in \Omega_T, \\
u(t, x) = 0, & t \in (0, T],\ x \in \partial\Omega, \\
u(0, x) = g(x) \in L^2(\Omega), & x \in \Omega,
\end{cases}$$
其中 $Lu := -\sum_{i, j=1}^d (a_{ij}(x) u_{x_i})_{x_j}$ 是一致椭圆算子（$a_{ij} = a_{ji} \in L^\infty(\Omega)$，椭圆常数 $\theta > 0$），且 $f: \mathbb{R} \to \mathbb{R}$ 是全局 Lipschitz 连续函数（常数记为 $L_f$，即 $|f(z_1) - f(z_2)| \le L_f |z_1 - z_2|$；记号上区分于微分算子 $L$）。

为什么不必再对非线性方程重做一遍 Galerkin 逼近？因为 §6.3–6.4 已经把**线性方程 $w_t + Lw = h$ 封装成了一个“输入源项 $h$、输出唯一弱解 $w$”的干净黑盒**！只需把任意函数 $u$ 喂进右端 $f(u)$，调用线性黑盒算出 $w = A[u]$，问题就等价于找 $A$ 的不动点 $u = A[u]$。当时间步长 $T_1$ 足够短时，$A$ 严格压缩，套 Banach 不动点定理得 $[0, T_1]$ 上的唯一解；又因步长 $T_1$ 与初值无关，一段段往后拼即可覆盖任意 $[0, T]$。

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
$$|A[x](t) - A[\widetilde{x}](t)| \le \int_0^T |f(s, x(s)) - f(s, \widetilde{x}(s))|\,ds \le L_f T \|x - \widetilde{x}\|_X,$$
故 $\|A[x] - A[\widetilde{x}]\|_X \le L_f T \|x - \widetilde{x}\|_X$。取步长 $T_1 < 1/L_f$，由 Banach 不动点定理（定理 6.7）立得 $[0, T_1]$ 上的唯一解。因步长 $T_1$ 只依赖 $L_f$ 而与初值 $a$ 无关，以 $x(T_1)$ 为新初值依次延拓到 $[T_1, 2T_1], [2T_1, 3T_1], \dots$ 即得全局解。

## 2. 半线性抛物方程的全局弱解存在唯一性

把上面 ODE 的“短时压缩 + 固定步长迭代延拓”模板原封不动搬到半线性抛物方程上：

**定理 6.8（半线性抛物方程全局弱解的存在唯一性）**：对任意 $T > 0$ 与 $g \in L^2(\Omega)$，半线性问题 $u_t + Lu = f(u),\ u|_{\partial\Omega} = 0,\ u(0) = g$ 存在唯一弱解 $\overline{u} \in L^2(0, T; H_0^1(\Omega))$（满足 $\overline{u}' \in L^2(0, T; H^{-1}(\Omega))$，从而 $\overline{u} \in C([0, T]; L^2(\Omega))$）。

**证明**：取 Banach 空间 $X := C([0, T_1]; L^2(\Omega))$（配最大范数 $\|v\|_X := \max_{0\le t\le T_1}\|v(t)\|_{L^2(\Omega)}$，其中短时间步长 $T_1 > 0$ 待定）。分三步完成：

**第一步：构造求解映射 $A: X \to X$（验证良定性）。**
任取 $\overline{u} \in X$，令 $h(t, x) := f(u(t, x))$。由 $f$ 的 Lipschitz 连续性有 $|f(z)| \le |f(0)| + L_f|z|$，平方得 $|f(z)|^2 \le 2|f(0)|^2 + 2L_f^2 z^2 =: C_0(1 + z^2)$，从而
$$\int_0^{T_1}\int_\Omega |h(t, x)|^2\,dx\,dt \le C_0 T_1\bigl(|\Omega| + \|\overline{u}\|_X^2\bigr) < \infty,$$
即 $h \in L^2(\Omega_{T_1})$。调用线性抛物存在唯一性理论（定理 6.2 与定理 6.6），线性问题
$$w_t + Lw = f(u) \quad (\text{于 }\Omega_{T_1}), \qquad w|_{\partial\Omega} = 0, \qquad w(0) = g$$
存在唯一弱解 $\overline{w} \in L^2(0, T_1; H_0^1(\Omega))$ 且 $\overline{w}' \in L^2(0, T_1; H^{-1}(\Omega))$；由时间连续性引理（引理 6.1）自动有 $\overline{w} \in C([0, T_1]; L^2(\Omega)) = X$。定义 $A[\overline{u}] := \overline{w}$，即得良定映射 $A: X \to X$。

**第二步：证明 $T_1$ 充分小时 $A$ 严格压缩。**
对任意 $\overline{u}, \widetilde{u} \in X$，记 $\overline{w}_1 = A[\overline{u}]$、$\overline{w}_2 = A[\widetilde{u}]$ 及差函数 $z := \overline{w}_1 - \overline{w}_2$（满足 $z(0) = 0$）。两弱方程相减，在时间积分弱方程（命题 6.4）中对任意 $t \in [0, T_1]$ 取测试函数 $\overline{v}(s) = \mathbf{1}_{[0, t]}(s)z(s)$，依次套用 $L^2$ 能量求导公式（引理 6.1(2)）、一致椭圆性 $B[z, z] \ge \theta\|\nabla z\|_{L^2}^2 \ge 0$ 与 $f$ 的 Lipschitz 性质：
$$\begin{aligned}
\frac{1}{2}\|z(t)\|_{L^2}^2
&\le \frac{1}{2}\|z(t)\|_{L^2}^2 + \theta\int_0^t \|\nabla z(s)\|_{L^2}^2\,ds \\
&\le \int_0^t \bigl(f(\overline{u}(s)) - f(\widetilde{u}(s)), z(s)\bigr)\,ds \\
&\le L_f\int_0^t \|\overline{u}(s) - \widetilde{u}(s)\|_{L^2}\|z(s)\|_{L^2}\,ds \le L_f T_1\,\|\overline{u} - \widetilde{u}\|_X\|z\|_X.
\end{aligned}$$
对左端关于 $t \in [0, T_1]$ 取最大值并约去 $\|z\|_X$（若 $\|z\|_X = 0$ 则平凡成立），立刻得到与 ODE 模板完全平行的压缩估计：
$$\|A[\overline{u}] - A[\widetilde{u}]\|_X = \|z\|_X \le 2 L_f T_1\,\|\overline{u} - \widetilde{u}\|_X.$$
因此只需取固定步长 $T_1 < \dfrac{1}{2 L_f}$（例如 $T_1 = \dfrac{1}{4 L_f}$，压缩因子 $\gamma = \frac{1}{2} < 1$；修正原讲义绕路使用 Poincaré 不等式还把 $T_1$ 写反为 $\frac{L}{8\varepsilon}$ 的问题）。由 Banach 不动点定理（定理 6.7），存在唯一不动点 $\overline{u} = A[\overline{u}]$，即 $[0, T_1]$ 上的弱解。

**第三步：固定步长迭代延拓至全局与全局唯一性。**
因 $\overline{u} \in C([0, T_1]; L^2(\Omega))$，终点处天然有 $\overline{u}(T_1) \in L^2(\Omega)$；又步长 $T_1 = \frac{1}{4 L_f}$ 只依赖 $L_f$ 而与初值无关，故以 $\overline{u}(T_1)$ 为新初值重复前两步，依次延拓到 $[T_1, 2T_1]$、$[2T_1, 3T_1]$……有限步即覆盖任意给定的 $[0, T]$。

最后证全局唯一性：若 $\overline{u}, \widetilde{u}$ 是 $[0, T]$ 上任意两个弱解，则 $z := \overline{u} - \widetilde{u}$ 满足第二步刚导出的积分不等式 $\|z(t)\|_{L^2}^2 \le 2 L_f\int_0^t \|z(s)\|_{L^2}^2\,ds$（$\forall t \in [0, T]$），由 Gronwall 不等式（同定理 6.2）立得 $\overline{u} \equiv \widetilde{u}$ 于 $[0, T]$。$\square$

### 配套习题（HW8 题 2）：周期强迫半线性热方程的周期解

**与 §6.5 理论的精确联系**：本题是半线性抛物方程 $u_t - u_{xx} = f(t, u)$（$f(t, u) = \sin u + \cos(2\pi t)$ 关于 $u$ 全局 Lipschitz，常数 $L_f = 1$）。与定理 6.8 在短时间步长上对曲线空间 $C([0, T_1]; L^2)$ 套用 Banach 不动点定理不同，本题中区间的扩散耗散率 $\pi^2$ 严格压过非线性 Lipschitz 常数 $1$，从而能量法直接给出任意时刻的指数压缩——因此可以直接把 Banach 不动点定理（定理 6.7）用在“走过一个周期的返回映射 $g \mapsto u_g(1, \cdot)$”上，一步构造出全局唯一的时间 $1$-周期解。

**题目**：考虑带时间周期源项的半线性热方程（空间区域 $(0, 1)$，记 $\|\cdot\| := \|\cdot\|_{L^2(0, 1)}$）：
$$\begin{cases}
u_t - u_{xx} = \sin u + \cos(2\pi t), & t > 0,\ 0 < x < 1, \\
u(t, 0) = u(t, 1) = 0.
\end{cases}$$
对每个 $g \in L^2(0, 1)$，记 $u_g$ 为满足 $u_g(0) = g$ 的弱解（假设初值问题的存在唯一性与通常的能量恒等式成立；提示：对 $w \in C_0^1(0, 1)$ 有尖锐 Poincaré 不等式 $\pi^2\|w\|^2 \le \|w_x\|^2$）。
1. 证明对一切 $g, h \in L^2(0, 1)$ 与 $t > 0$，有 $\|u_g(t) - u_h(t)\| \le e^{-(\pi^2 - 1)t}\|g - h\|$。
2. 定义周期返回映射 $A: L^2(0, 1) \to L^2(0, 1),\ g \mapsto u_g(1, \cdot)$。证明 $A$ 存在唯一不动点 $g_*$，并记 $u_* := u_{g_*}$，证明 $u_*(t + 1, \cdot) = u_*(t, \cdot)$（$\forall t \ge 0$），即存在关于时间 $1$-周期的解。
3. 证明对一切 $g \in L^2(0, 1)$ 与 $t > 0$，有 $\|u_g(t) - u_*(t)\| \le e^{-(\pi^2 - 1)t}\|g - u_*(0)\|$。

**解答**：

**(1)** 记差函数 $w := u_g - u_h$，则 $w$ 满足 $w_t - w_{xx} = \sin u_g - \sin u_h$、$w|_{\partial(0, 1)} = 0$ 与 $w(0) = g - h$。提示的尖锐 Poincaré 不等式 $\pi^2\|v\|^2 \le \|v_x\|^2$ 由 $C_0^1(0, 1)$ 的稠密性延拓至一切 $v \in H_0^1(0, 1)$。套用能量恒等式（引理 6.1(2) 形式），配合 $|\sin a - \sin b| \le |a - b|$、Cauchy–Schwarz 与尖锐 Poincaré 不等式：
$$\frac{1}{2}\frac{d}{dt}\|w(t)\|^2 + \pi^2\|w(t)\|^2 \le \frac{1}{2}\frac{d}{dt}\|w(t)\|^2 + \|w_x(t)\|^2 = \int_0^1 (\sin u_g - \sin u_h)w\,dx \le \|w(t)\|^2.$$
整理得 $\frac{d}{dt}\|w(t)\|^2 \le -2(\pi^2 - 1)\|w(t)\|^2$，即 $\frac{d}{dt}\bigl(e^{2(\pi^2 - 1)t}\|w(t)\|^2\bigr) \le 0$。在 $[0, t]$ 上积分并开方立得 $\|u_g(t) - u_h(t)\| \le e^{-(\pi^2 - 1)t}\|g - h\|$。

**(2)** 在（1）中令 $t = 1$，得 $\|A(g) - A(h)\| = \|u_g(1) - u_h(1)\| \le e^{-(\pi^2 - 1)}\|g - h\|$。因 $\pi^2 - 1 > 0$，压缩常数 $\gamma := e^{-(\pi^2 - 1)} \in (0, 1)$；而 $L^2(0, 1)$ 是完备度量空间（Banach 空间），由 Banach 不动点定理（定理 6.7），$A$ 存在唯一不动点 $g_* \in L^2(0, 1)$，满足 $u_*(1, \cdot) = g_* = u_*(0, \cdot)$。

定义时间平移函数 $v(t, x) := u_*(t + 1, x)$（$t \ge 0$）。因强迫项 $\cos(2\pi(t + 1)) = \cos(2\pi t)$ 具有时间周期 $1$，$v$ 与 $u_*$ 满足同一个初边值方程，且在 $t = 0$ 处初值相同：$v(0, \cdot) = u_*(1, \cdot) = g_* = u_*(0, \cdot)$。由初值问题弱解的唯一性立得 $u_*(t + 1, \cdot) = u_*(t, \cdot)$（$\forall t \ge 0$）。

**(3)** 直接在（1）中取 $h = g_* = u_*(0)$ 即得 $\|u_g(t) - u_*(t)\| \le e^{-(\pi^2 - 1)t}\|g - u_*(0)\|$（任何初值对应的解都以指数速率收敛至这个唯一的 $1$-周期解 $u_*$）。$\square$

---

## 全章回顾：§6.1–6.5 逻辑脉络总图

1. **§6.1–6.2（弱解框架）**：对 $u_t + Lu = f$ 乘测试函数 $v \in H_0^1(\Omega)$ 分部积分得到双线性型 $B[u, v; t]$；由能量界受 $\|v\|_{H_0^1}$ 而非 $\|v\|_{L^2}$ 控制，自然引出对偶空间 $H^{-1}(\Omega)$ 与包含链 $H_0^1 \subset L^2 \subset H^{-1}$；再由偶反射、时间磨光与一致 Cauchy 性建立引理 6.1（$\overline{u} \in C([0, T]; L^2(\Omega))$ 且 $\frac{d}{dt}\|\overline{u}\|_{L^2}^2 = 2\langle\overline{u}', \overline{u}\rangle$），赋初值 $\overline{u}(0) = g$ 以严格意义。
2. **§6.3（能量下界与唯一性）**：一致椭圆性 $\implies$ Gårding 不等式（引理 6.3），配时间积分弱方程（命题 6.4）与 Gronwall 不等式立得唯一性（定理 6.2）。
3. **§6.4（Galerkin 存在性）**：取 $-\Delta$ 的双正交特征基把 PDE 投影为线性 ODE 组，依次建立 $L^\infty_t L^2_x$、$L^2_t H_0^1$ 与 $L^2_t H^{-1}$ 一致能量估计（定理 6.5），用弱紧性抽极限并以线性衰减测试函数 $(1 - t/T)w_k$ 经时间分部积分验证初值（定理 6.6）。
4. **§6.5（半线性不动点法）**：将线性求解器封装为 $C([0, T_1]; L^2(\Omega))$ 上的自映射，直接由最大范数在短时间步长 $T_1 < \frac{1}{2 L_f}$ 上证明严格压缩，结合 Banach 不动点定理（定理 6.7）与无关初值的固定步长迭代延拓得到全局存在唯一性（定理 6.8）。
