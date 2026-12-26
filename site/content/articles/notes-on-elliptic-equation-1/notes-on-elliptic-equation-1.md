---
title: notes-on-elliptic-equation-1
date: 2026-12-26
category: miscellaneous/inbox/unclassified
---
# 偏微分方程讲义（4.1–4.5）：拉普拉斯方程与泊松方程

> **预设读者基础**：对多元微积分（链式法则、分部积分、散度定理、球坐标积分）、常微分方程基础及实分析基础（$L^1/L^2/L^\infty$ 范数、一致收敛、控制收敛定理）有一定了解；可能接触过傅里叶变换、热方程或复分析中的调和函数（不知道也未必影响阅读，文中用到时会写出约定与性质并自洽处理）；尚未系统学过拉普拉斯方程的基本解、格林函数、平均值理论、调和函数正则性与能量法/最大值原理稳定性估计。
>
> **范围说明**：完整覆盖课程讲义 4.1–4.5 的全部命题、引理、定理、注记与例子，技术细节以 Evans《Partial Differential Equations》(2nd Ed.) 为基准，并修正原讲义中的多处符号错误、定理方向颠倒与论证缺口。

---

## 预备工具（常用前置集中回顾）

全文固定空间维数 $d \ge 1$，记开球 $B_r(x) := \{y \in \mathbb{R}^d : |y - x| < r\}$，记 $\alpha_d := |B_1(0)| = \frac{\pi^{d/2}}{\Gamma(d/2+1)}$ 为 $\mathbb{R}^d$ 中单位球体积（前几个例子为 $\alpha_1 = 2,\ \alpha_2 = \pi,\ \alpha_3 = \frac{4}{3}\pi$），则
$$|B_r(x)| = \alpha_d r^d, \qquad |\partial B_r(x)| = d\alpha_d r^{d-1}.$$

1. **散度定理（Gauss–Green 定理）**：设 $\Omega \subset \mathbb{R}^d$ 为有界 $C^1$（或分段 $C^1$）区域，$\nu$ 为 $\partial\Omega$ 上的**向外单位法向量**，$F \in C^1(\overline{\Omega}; \mathbb{R}^d)$，则
   $$\int_\Omega \operatorname{div} F\,dx = \int_{\partial\Omega} F\cdot\nu\,dS.$$
   - **纯几何直观**：把向量场 $F$ 看作空间上的流速场，右端 $\int_{\partial\Omega} F\cdot\nu\,dS$ 计算单位时间内流出边界 $\partial\Omega$ 的净体积；内部一个边长为 $dx, dy, dz$ 的体积微元沿 $x$ 方向两侧的流速差为 $\partial_x F_1\,dx$，在无穷小时间 $dt$ 内引起的体积变化为 $(\partial_x F_1\,dx)\,dy\,dz\,dt$，故单位时间的体积变化率贡献为 $\partial_x F_1\,dx\,dy\,dz$，各方向相加即局部体积膨胀率 $\operatorname{div} F$。对全区域积分，内部各微元体积膨胀率之和等于流出边界的总净通量。

2. **格林第一公式（分部积分）**：对 $u \in C^2(\overline{\Omega}),\ v \in C^1(\overline{\Omega})$，取 $F = v\nabla u$（由 $\operatorname{div}(v\nabla u) = \nabla v\cdot\nabla u + v\Delta u$），得
   $$\int_\Omega (-\Delta u)v\,dx = \int_\Omega \nabla u\cdot\nabla v\,dx - \int_{\partial\Omega} \frac{\partial u}{\partial\nu}v\,dS,$$
   其中 $\frac{\partial u}{\partial\nu} := \nabla u\cdot\nu$ 为外法向导数。特别地，取 $v \equiv 1$ 得后文高频使用的通量公式：
   $$\int_\Omega (-\Delta u)\,dx = -\int_{\partial\Omega} \frac{\partial u}{\partial\nu}\,dS.$$
   - **在散度定理直观基础上的几何理解**（互换记号写成 $\int_{\partial\Omega} u(\nabla v\cdot\nu)\,dS = \int_\Omega \nabla u\cdot\nabla v\,dx + \int_\Omega u\Delta v\,dx$）：
     - *微观（散度乘积法则 $\operatorname{div}(u\nabla v) = \nabla u\cdot\nabla v + u\Delta v$）*：把 $u\nabla v$ 看作速度场 $\nabla v$ 乘上空间上逐点变化的背景权重 $u$。设质点沿速度场 $\nabla v$ 的流线 $\varphi_t(x)$ 运动（满足 $\varphi_0(x) = x$，$\left.\frac{d}{dt}\right|_{t=0}\varphi_t(x) = \nabla v(x)$），则总散度由两项分别贡献：$u\Delta v$ 是流场 $\nabla v$ 自身的体积膨胀率 $\operatorname{div}(\nabla v) = \Delta v$ 乘以当前权重 $u$；而 $\nabla u\cdot\nabla v = \left.\frac{d}{dt}\right|_{t=0}u(\varphi_t(x))$ 是质点沿速度向量 $\nabla v$ 移动时读到的背景权重 $u$ 自身的变化速率（即 $u$ 沿 $\nabla v$ 的方向导数）。
     - *宏观直观*：两边在 $\Omega$ 上积分，左边是单位时间穿过边界 $\partial\Omega$ 的总权重通量；右边除流场内部膨胀“挤出去”的权重 $\int_\Omega u\Delta v\,dx$ 外，$\int_\Omega \nabla u\cdot\nabla v\,dx$ 对应流体沿着流速方向从流入点走到流出点的路径上，即便流速本身没有膨胀，沿途各微元段背景权重的变化累加（在细流管上首尾相消，即“出口权重减入口权重”乘以该流管的体积通量 $d\Phi = |\nabla v|\,dA_\perp$）产生的净权重通量。
     - *严格化表述*：上述直观等价于用两种视角计算随流 $\varphi_t$ 移动的区域总权重 $M(t) := \int_{\varphi_t(\Omega)} u(y)\,dy$ 在 $t = 0$ 处的导数 $M'(0)$。边界视角给出 $M'(0) = \int_{\partial\Omega} u(\nabla v\cdot\nu)\,dS$；换元 $y = \varphi_t(x)$ 拉回固定区域写成 $M(t) = \int_\Omega u(\varphi_t(x))\det(D\varphi_t(x))\,dx$，由 $D\varphi_t(x) = I + t\,D(\nabla v)(x) + o(t)$ 得 $\left.\frac{d}{dt}\right|_{t=0}\det(D\varphi_t(x)) = \operatorname{tr}(\operatorname{Hess} v(x)) = \Delta v(x)$，乘积求导立得
       $$M'(0) = \underbrace{\int_\Omega \bigl(\nabla u(x)\cdot\nabla v(x)\bigr)\,dx}_{\text{微元挪了位置，踩到了不同的 }u} + \underbrace{\int_\Omega u(x)\,\Delta v(x)\,dx}_{\text{微元自身胀缩，覆盖体积变了}}.$$

3. **格林第二公式**：对 $u, v \in C^2(\overline{\Omega})$，将格林第一公式中的 $u, v$ 互换相减（消去对称项 $\int_\Omega \nabla u\cdot\nabla v\,dx$），得
   $$\int_\Omega (u\Delta v - v\Delta u)\,dx = \int_{\partial\Omega}\left(u\frac{\partial v}{\partial\nu} - v\frac{\partial u}{\partial\nu}\right)dS.$$

4. **球坐标（余面积）积分公式**：$\displaystyle\int_{B_r(x)} f(y)\,dy = \int_0^r \left(\int_{\partial B_s(x)} f\,dS\right)ds$。

5. **卷积与带参数 Cauchy–Young 不等式**：
   - $(f * g)(x) := \int_{\mathbb{R}^d} f(x - y)g(y)\,dy = \int_{\mathbb{R}^d} f(y)g(x - y)\,dy$（作代换 $z = x - y$）；
   - 对任意 $a, b \in \mathbb{R}$ 与 $\varepsilon > 0$，由 $(\varepsilon^{-1/2}|a| - \varepsilon^{1/2}|b|)^2 \ge 0$ 得 $|ab| \le \frac{1}{2\varepsilon}a^2 + \frac{\varepsilon}{2}b^2$。

6. **傅里叶变换基本性质（仅用于 §4.1.1 的启发式推导）**：采用约定 $\widehat{f}(\xi) := \int_{\mathbb{R}^d} f(x)e^{-2\pi i x\cdot\xi}\,dx$，逆变换 $f(x) = \int_{\mathbb{R}^d} \widehat{f}(\xi)e^{2\pi i x\cdot\xi}\,d\xi$，其四条基本性质为：
   - **微分变乘法**：$\widehat{\partial_{x_j} f}(\xi) = 2\pi i\xi_j\widehat{f}(\xi)$，从而 $\widehat{-\Delta f}(\xi) = 4\pi^2|\xi|^2\widehat{f}(\xi)$；
   - **点源变换**：原点处的 Dirac 分布满足 $\widehat{\delta_0}(\xi) = 1$；
   - **旋转相容**：对正交矩阵 $O \in O(d)$，若 $g(x) = f(Ox)$，则 $\widehat{g}(\xi) = \widehat{f}(O\xi)$（特别地，频域径向函数对应空域径向函数）；
   - **缩放相容**：对 $\lambda > 0$，若 $g(x) = f(\lambda x)$，则 $\widehat{g}(\xi) = \lambda^{-d}\widehat{f}(\xi/\lambda)$（特别地，频域齐次次数为 $-\alpha$ 对应空域齐次次数为 $\alpha - d$）。

---

## 整体思路与核心纲领

本部分研究最基本的椭圆型偏微分方程——**拉普拉斯方程** $\Delta u = 0$ 与**泊松方程** $-\Delta u = f$（其中 $\Delta u := \sum_{i=1}^d \partial_{x_i}^2 u = \operatorname{tr}(\operatorname{Hess} u)$；泊松方程带负号是为了让 $-\Delta$ 成为正算子——当 $u|_{\partial\Omega}=0$ 时格林第一公式给出 $\int_\Omega (-\Delta u)u\,dx = \int_\Omega |\nabla u|^2\,dx \ge 0$——并与后文 $Lu = -\Delta u + c(x)u$ 统一）。物理上它描述平衡态扩散量（通量 $\mathbf{F} = -a\nabla u$ 的边界净通量平衡即 $\Delta u = 0$，存在分布源项时即 $-\Delta u = f$）。

整个 4.1–4.5 节的所有定理与技术细节，都由下面**四条清晰主线**自然推演出来。

---

### 纲领一：全空间显式求解——对称性、点源叠加与基本解（§4.1）

**问题**：给定全空间 $\mathbb{R}^d$ 上的源项 $f \in C_c^2(\mathbb{R}^d)$，如何显式求出泊松方程 $-\Delta u = f$ 的解？

1. **拉普拉斯算子的三大结构性质**：
   - **线性性**：$-\Delta(\alpha u + \beta v) = \alpha(-\Delta u) + \beta(-\Delta v)$；
   - **平移不变性**：因 $\Delta$ 为常系数算子，若 $-\Delta u(x) = f(x)$，则对任意 $y \in \mathbb{R}^d$，平移函数 $u_y(x) := u(x - y)$ 满足 $-\Delta_x u_y(x) = f(x - y)$；
   - **旋转不变性**：对任意正交矩阵 $O \in O(d)$，令 $v(x) := u(Ox)$，由链式法则得 $\operatorname{Hess} v(x) = O^T(\operatorname{Hess} u)(Ox)O$；矩阵的迹在正交相似下不变，故 $\Delta v(x) = (\Delta u)(Ox)$，即调和性在旋转下不变。

2. **什么是基本解？为什么一般源项的解恰好是卷积 $\Phi * f$？**
   - 类比有限维线性代数：解 $Lu = f$ 只需先求出每个标准基 $e_j$ 的响应 $Lu_j = e_j$，再按 $f = \sum f_j e_j$ 线性叠加得 $u = \sum f_j u_j$。
   - 在连续空间 $\mathbb{R}^d$ 中，“集中在单点 $y$ 的标准基”是 **Dirac $\delta$ 分布** $\delta_y(x) = \delta(x - y)$（形式上在 $x \ne y$ 处为 $0$、总质量为 $1$，满足筛选性质 $\int_{\mathbb{R}^d} \varphi(y)\delta(x - y)\,dy = \varphi(x)$），因此任意源项 $f$ 可形式拆成各点源的连续叠加：
     $$f(x) = \int_{\mathbb{R}^d} f(y)\,\delta(x - y)\,dy.$$
   - 先解原点处单位点源的方程，其解称为**基本解（fundamental solution）** $\Phi(x)$，形式上满足 $-\Delta\Phi = \delta_0$（严格含义是：$\Phi$ 在 $\mathbb{R}^d \setminus \{0\}$ 上光滑调和 $\Delta\Phi = 0$，且绕原点的任意球面负外法向通量恒为 $1$，即 $-\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial\nu}\,dS = 1$——对应形式上对球 $B_r(0)$ 积分并套格林第一公式 $v \equiv 1$ 特例）。
   - 由**平移不变性**，点 $y$ 处点源 $\delta(x - y)$ 的响应自动是 $\Phi(x - y)$；由**线性叠加**，把 $f(x) = \int f(y)\delta(x-y)\,dy$ 中每个 $\delta(x-y)$ 换成 $\Phi(x-y)$，立刻得到解的卷积表达式：
     $$u(x) = \int_{\mathbb{R}^d} \Phi(x - y)f(y)\,dy = (\Phi * f)(x).$$

3. **两条路线显式求出 $\Phi$**：
   - **球对称 ODE 路线（全维数 $d \ge 1$ 统一适用）**：因 $\delta_0$ 与 $\Delta$ 皆旋转不变，设径向解 $\Phi(x) = v(r)$（$r = |x|$）。求导化为 $v''(r) + \frac{d-1}{r}v'(r) = 0$，乘以 $r^{d-1}$ 写成 $(r^{d-1}v')' = 0$，积分得 $v'(r) = a r^{1-d}$；由通量归一化 $-\int_{\partial B_r} v'(r)\,dS = -d\alpha_d a = 1$ 定出 $a = -\frac{1}{d\alpha_d}$。再积分一次（$d \ne 2$ 时积分回去是 $\frac{a}{2-d}r^{2-d}$），一次性得到全维数基本解（$d=1$ 线性 $-\frac{1}{2}|x|$，$d=2$ 对数 $-\frac{1}{2\pi}\log|x|$，$d \ge 3$ 幂次 $\frac{1}{d(d-2)\alpha_d}|x|^{2-d}$）以及全维数统一的梯度公式 $\nabla\Phi(x) = -\frac{1}{d\alpha_d}\frac{x}{|x|^d}$。
   - **傅里叶变换路线（$d \ge 3$ 的启发）**：直接套用预备工具 6 中的四条性质——对 $-\Delta\Phi = \delta_0$ 取变换得 $\widehat{\Phi}(\xi) = \frac{1}{4\pi^2|\xi|^2}$；该函数在频域径向且齐次次数为 $-2$，由旋转与缩放相容性立刻推出空域 $\Phi(x)$ 径向且齐次次数为 $2 - d$，即 $\Phi(x) = c_d|x|^{2-d}$（逆积分 $|\xi|^{-2}$ 仅在 $d \ge 3$ 时在原点附近局部可积），再由通量条件定出 $c_d = \frac{1}{d(d-2)\alpha_d}$。

4. **严格验证 $-\Delta(\Phi * f) = f$ 的核心技术**：
   - **为什么不能直接把 $\Delta_x$ 移到积分号里的 $\Phi(x-y)$ 处？** 在球坐标体积元 $d\alpha_d r^{d-1}\,dr$ 下，$\Phi$ 与一阶导 $|\nabla\Phi(z)| = \frac{1}{d\alpha_d}|z|^{1-d}$ 在原点都是**局部可积**的（$\int_0^R 1\,dr = R < \infty$）；真正不可积的是**二阶导数** $|D^2\Phi(z)| \sim |z|^{-d}$（$\int_0^R r^{-1}\,dr = \infty$）。因此直接把 $\Delta_x$ 作用在积分号里的 $\Phi(x-y)$ 上既无意义，又会因 $x \ne y$ 时 $\Delta_x\Phi = 0$ 而错误算出 $0$。
   - **两步标准技术**：第一步，卷积换元写成 $u(x) = \int_{\mathbb{R}^d} \Phi(y)f(x - y)\,dy$，因 $\Phi$ 局部可积且 $f \in C_c^2$，导数可合法地全部落在 $f$ 上，证得 $u \in C^2$ 且
     $$\Delta u(x) = \int_{\mathbb{R}^d} \Phi(y)\Delta_x f(x - y)\,dy = \int_{\mathbb{R}^d} \Phi(y)\Delta_y f(x - y)\,dy.$$
     第二步，挖去奇点小球 $B_\varepsilon(0)$：球内积分由 $\Delta f$ 有界以及 $\Phi$ 局部可积（从而控制收敛定理 / 积分绝对连续性给出 $\int_{B_\varepsilon}|\Phi|\,dy \to 0$）而消失；球外用**格林第二公式**把 $\Delta_y$ 搬回 $\Phi$ 上（利用 $\Delta\Phi = 0$ 消去体积分），边界上 $\int_{\partial B_\varepsilon}\Phi\frac{\partial f}{\partial\nu}\,dS$ 因球面积 $O(\varepsilon^{d-1})$ 压过 $|\Phi(\varepsilon)|$（乘积量级在 $d=1, 2, \ge 3$ 时为 $\varepsilon, \varepsilon|\log\varepsilon|, \varepsilon$）而趋于 $0$，剩下的 $-\int_{\partial B_\varepsilon} f(x-y)\frac{\partial\Phi}{\partial\nu}\,dS$ 恰好利用 $\Phi$ 的单位通量条件化为球面平均 $-\frac{1}{|\partial B_\varepsilon|}\int_{\partial B_\varepsilon} f(x-y)\,dS \to -f(x)$。

---

### 纲领二：有界区域与特殊区域——格林函数、校正分解与反射法（§4.2）

**问题**：对区域 $\Omega \subset \mathbb{R}^d$（$d \ge 2$）上的 Dirichlet 问题 $-\Delta u = f$ 于 $\Omega$、$u|_{\partial\Omega} = g$，如何导出解的表示公式，并在半空间与球上显式算出来？

1. **格林函数的唯一定义与校正分解机制**：
   - 与全空间基本解完全平行，区域 $\Omega$ 的**格林函数** $G(x, y)$ 定义为满足“区域内点源响应 + 零边界条件”的函数：形式上 $-\Delta_y G(x, y) = \delta_x(y)$ 于 $\Omega$、$G(x, y) = 0$ 于 $\partial\Omega$；在经典意义下严格等价于——余项 $\phi^x(y) := \Phi(y - x) - G(x, y)$ 可延拓为 $\Omega$ 内调和函数且在 $\partial\Omega$ 上等于 $\Phi(y - x)$。
   - **为什么必须有这个零边界条件？** 若直接拿基本解 $\Phi(y-x)$ 与解 $u$ 在挖球域 $\Omega\setminus\overline{B_\varepsilon(x)}$ 上做格林第二公式，边界会出现未知的法向导数 $\int_{\partial\Omega} \Phi(y-x)\frac{\partial u}{\partial\nu}\,dS$；换用满足 $G|_{\partial\Omega} = 0$ 的格林函数（等价于用调和校正函数 $\phi^x$ 在边界上抵消 $\Phi(y-x)$），$\frac{\partial u}{\partial\nu}$ 项自动消失，直接得到**格林表示公式**：
     $$u(x) = \int_\Omega G(x, y)f(y)\,dy + \int_{\partial\Omega} K(x, y)g(y)\,dS(y), \qquad K(x, y) := -\frac{\partial G}{\partial\nu_y}(x, y).$$
   - 同时，在挖去两个小球 $B_\varepsilon(x)\cup B_\varepsilon(y)$ 的区域上对 $G(x, z)$ 与 $G(y, z)$ 用格林第二公式，立即得**对称性** $G(x, y) = G(y, x)$。

2. **特殊区域的显式构造（把内部奇点反射到区域外）**：
   - 按定义，构造 $G(x, y) = \Phi(y-x) - \phi^x(y)$ 归结为找在 $\Omega$ 内调和、在 $\partial\Omega$ 上等于 $\Phi(y-x)$ 的校正函数 $\phi^x$。只要把奇点 $x \in \Omega$ 反射到区域外的镜像点 $\overline{x} \notin \overline{\Omega}$，函数 $y \mapsto \Phi(y - \overline{x})$ 在 $\Omega$ 内自动调和，只需调好比例使其在边界上与 $\Phi(y-x)$ 相等：
     - **半空间 $\mathbb{R}^d_+ = \{x_1 > 0\}$**：镜像反射 $\overline{x} = (-x_1, \widetilde{x})$ 满足边界上 $|y - x| = |y - \overline{x}|$，直接取 $\phi^x(y) = \Phi(y - \overline{x})$；
     - **球 $B_R(0)$**：球面反演 $\overline{x} = \frac{R^2}{|x|^2}x$ 满足阿波罗尼斯比例 $|y - x| = \frac{|x|}{R}|y - \overline{x}|$（$y \in \partial B_R$），直接取 $\phi^x(y) = \Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right)$（$x = 0$ 取常数 $\Phi(R)$）。

3. **反向验证泊松公式（逼近恒等元框架）**：
   - 由对称性及光滑性，对 $y \in \partial\Omega$ 有 $\Delta_x K(x, y) = 0$ $\implies$ 积分号下求导得 $u \in C^\infty$ 且 $\Delta u = 0$；
   - 验证 $K > 0$ 与 $\int_{\partial\Omega} K(x, y)\,dS(y) = 1$（球上直接对 $u \equiv 1$ 用格林公式；半空间在有界半圆球上用格林公式，利用偶极衰减 $|\nabla_y G| = O(R^{-d})$ 得半球面积分 $O(R^{-1}) \to 0$）；
   - 将 $u(x) - g(y_0) = \int K(x, y)(g(y) - g(y_0))\,dS(y)$ 拆成近处 $|y-y_0|<\delta$（由 $g$ 连续性控为 $\varepsilon$）与远处 $|y-y_0|\ge\delta$（当 $x \to y_0$ 时泊松核分子 $x_1$ 或 $R^2-|x|^2$ 趋于 $0$，尾部积分消失），从而严格恢复边界值。

---

### 纲领三：不依赖显式解的内部结构——平均值性质导出调和函数的全部刚性（§4.3）

**核心总开关**：固定 $x \in \Omega$，考察球面平均 $\phi(r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS$。换元到单位球面再对 $r$ 求导，套散度定理一步得
$$\phi'(r) = \frac{r}{d|B_r(x)|}\int_{B_r(x)} \Delta u(y)\,dy.$$
由此立见：$\Delta u = 0 \iff \phi(r) \equiv \lim_{s\to 0^+}\phi(s) = u(x)$；对半径用球坐标积分即得实心球平均也等于 $u(x)$。从这一个性质自然长出调和函数的五条刚性：

1. **自动光滑性**：取径向对称磨光核 $\eta_\varepsilon \in C_c^\infty(B_\varepsilon)$ 作卷积 $u_\varepsilon = u * \eta_\varepsilon \in C^\infty$；球坐标下每一层球面平均都被平均值性质换回 $u(x)$，竟直接得 **$u_\varepsilon \equiv u$**，故仅连续且满足平均值性质就自动属于 $C^\infty$ 且调和。
2. **强/弱最大值原理与有界域唯一性**：若连通域内点 $x_0$ 取到最大值 $M$，实心球平均值迫使整球内 $u \equiv M$，故 $\{u = M\}$ 既开又闭，由连通性必为全区域；差函数应用弱最大值原理立得有界域泊松方程解唯一。
3. **导数局部估计 $\implies$ 实解析性、Liouville 定理与全空间/半空间解刻画**：
   - 因 $\partial_{x_j} v$ 仍调和，对其用实心球平均值 + 散度定理即把一阶导数控成球面 $L^\infty$ 界 $|\partial_{x_j} v(x_0)| \le \frac{d}{s}\|v\|_{L^\infty(\partial B_s(x_0))}$；
   - 通过**同心薄壳归纳**（每次剥厚度 $s = r/k$ 的外壳把阶数降 $1$，最内层用 $0$ 阶平均值换成 $L^1$ 范数），得任意阶估计 $|D^\alpha u(x_0)| \le \frac{(2^{d+1}dk)^k}{\alpha_d r^{d+k}}\|u\|_{L^1(B_r(x_0))}$；
   - **三条推论**：(a) 在 $x_0$ 的整个邻域上一致应用该界，借 $k^k \le e^k k! \le (de)^k \alpha!$ 抵消 $\alpha!$，证明 Taylor **Lagrange 余项 $R_N(x) \to 0$**（即实解析性）；(b) 取 $k=1$ 并令 $r \to \infty$ 压出 $\nabla u \equiv 0$（**Liouville 定理**）；(c) 推得 $d \ge 3$ 全空间泊松方程有界解只差常数，以及半空间有界调和解唯一性（关于边界作**奇延拓**，用球泊松公式与有界域唯一性验证过边界仍调和，再套 Liouville 定理）。
4. **Harnack 不等式**：对非负调和函数 $u \ge 0$，相邻两点满足包含关系 $B_r(q) \subset B_{2r}(p) \subset \Omega$，由非负性与体积比得 $u(p) \ge 2^{-d}u(q)$；对紧连通子集 $V \Subset \Omega$ 用有限球链覆盖迭代，即得一致常数 $\sup_V u \le C(V)\inf_V u$。
5. **横向类比（热方程平均值公式）**：球面 $\partial B_r(x)$ 本质上是基本解 $\Phi$ 的等值面；热方程 $u_t = \Delta u$ 相应取热核等值面围成“热球” $E(t, x; r)$（落在过去时间 $s \le t$，体现因果性），同样可由缩放求导与分部积分得平均值公式。

---

### 纲领四：脱离显式解的普适稳定性——$L^2$ 能量法与 $L^\infty$ 屏障法（§4.4–4.5）

**问题**：加入非负零阶项 $Lu := -\Delta u + c(x)u = f$（$c \ge 0$）后，基本解与平均值性质不再适用，如何直接建立解对 $(f, g)$ 的先验估计？

1. **$L^2$ 能量法（积分视角，§4.4）**：对齐次边值 $u|_{\partial\Omega} = 0$ 两边乘 $u$ 积分并套格林第一公式，得能量等式 $\int_\Omega |\nabla u|^2 + \int_\Omega c u^2 = \int_\Omega fu$。右端用 Cauchy–Young 不等式拆出 $\frac{\varepsilon}{2}\int u^2$：若 $c \ge c_0 > 0$，直接吸收进左端 $c_0\int u^2$（**无需区域有界**）；若仅 $c \ge 0$ 且 $\Omega$ 有界，用 4 行微积分基本定理 + Cauchy–Schwarz 证得 **Poincaré 不等式** $\int u^2 \le L^2\int |\nabla u|^2$，吸收进左端 $\int |\nabla u|^2$。
2. **$L^\infty$ 弱最大值原理与屏障法（逐点视角，§4.5）**：内点正极大值处 $\operatorname{Hess} u \le 0 \implies -\Delta u \ge 0$ 且 $cu \ge 0$，故严格次解 $Lu < 0$ 不能在内点取正最大值。对 $Lu \le 0$，可通过“限制到 $V = \{u > 0\}$ 丢掉 $cu$ 再加 $\varepsilon|x|^2$”或“加非正指数扰动 $\varepsilon(e^{x_1} - M)$”归约到严格情形（注意 $u - \varepsilon|x|^2$ 符号相反，$u + \varepsilon|x|^2$ 会被 $c$ 项破坏），由此得**比较原理**。再构造显式**屏障函数** $w \ge 0$ 压住源项（$Lw \ge \sup|f|$）与边界（$w|_{\partial\Omega} \ge \max_{\partial\Omega}|g|$）——对无一阶项的 $L = -\Delta + c$ 直接取二次屏障 $w(x) = G + \frac{F}{2}(L^2 - x_1^2)$，比较原理立得 $-w \le u \le w$。

---

# 4.1 基本解与全空间泊松方程

**定义（基本解）**：若函数 $\Phi \in L^1_{\mathrm{loc}}(\mathbb{R}^d)$ 在 $\mathbb{R}^d \setminus \{0\}$ 上光滑调和（$\Delta\Phi = 0$），且对任意 $r > 0$ 满足通量归一化 $-\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial\nu}\,dS = 1$（形式上记为 $-\Delta\Phi = \delta_0$ 于 $\mathbb{R}^d$），则称 $\Phi$ 为拉普拉斯算子的**基本解（fundamental solution）**。

## 4.1.1 球对称性论证（全维数 $d \ge 1$）与傅里叶启发（$d \ge 3$）

**引理 4.2（径向函数的拉普拉斯算子）**：设 $u(x) = v(r)$（$r = |x| > 0$），$v \in C^2(0, \infty)$。则
$$\Delta u(x) = v''(r) + \frac{d-1}{r}v'(r).$$

**证明**：由 $\partial_{x_i} r = \frac{x_i}{r}$ 与链式法则，
$$\partial_{x_i} u = v'(r)\frac{x_i}{r}, \qquad \partial_{x_i}^2 u = v''(r)\frac{x_i^2}{r^2} + v'(r)\left(\frac{1}{r} - \frac{x_i^2}{r^3}\right).$$
对 $i = 1, \dots, d$ 求和并利用 $\sum_{i=1}^d x_i^2 = r^2$ 即得结论。$\square$

**推导全维数基本解**：寻找径向解 $\Phi(x) = v(r)$。令 $\Delta\Phi = 0$（$r > 0$），由引理 4.2 得 $v''(r) + \frac{d-1}{r}v'(r) = 0$，两边乘 $r^{d-1}$ 化为 $(r^{d-1}v'(r))' = 0$，故 $v'(r) = a r^{1-d}$。由归一化条件
$$1 = -\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial\nu}\,dS = -v'(r)|\partial B_r(0)| = -d\alpha_d a$$
（$d = 1$ 时 $\partial B_r(0) = \{-r, r\}$，两处外法向导数之和为 $2v'(r) = 2a$，与 $\alpha_1 = 2$ 一致），解得 $a = -\frac{1}{d\alpha_d}$。再对 $r$ 积分并舍去无影响的加性常数（$d \ne 2$ 时原函数为 $\frac{a}{2-d}r^{2-d}$），得**全维数基本解**：
$$\Phi(x) := \begin{cases}
-\dfrac{1}{2}|x|, & d = 1, \\[6pt]
-\dfrac{1}{2\pi}\log|x|, & d = 2, \\[6pt]
\dfrac{1}{d(d-2)\alpha_d}|x|^{2-d}, & d \ge 3,
\end{cases} \qquad (x \in \mathbb{R}^d \setminus \{0\}). \tag{4.1}$$
所有维数下梯度具有统一公式：
$$\nabla\Phi(x) = v'(r)\frac{x}{r} = -\frac{1}{d\alpha_d}\frac{x}{|x|^d} \qquad (x \ne 0). \tag{4.2}$$
由此直接读出奇点量级：$|\nabla\Phi(x)| = \frac{1}{d\alpha_d}|x|^{1-d}$（在原点局部可积），$|D^2\Phi(x)| \le C|x|^{-d}$（在原点不可积）。

**对比：傅里叶变换法（$d \ge 3$ 的启发）**：对 $-\Delta\Phi = \delta_0$ 取傅里叶变换，由预备工具 6 得 $4\pi^2|\xi|^2\widehat{\Phi}(\xi) = 1$，即形式上
$$\Phi(x) = \left(\frac{1}{4\pi^2|\xi|^2}\right)^\vee = \int_{\mathbb{R}^d} \frac{e^{2\pi i x\cdot\xi}}{4\pi^2|\xi|^2}\,d\xi. \tag{4.3}$$
仅当 $d \ge 3$ 时 $|\xi|^{-2}$ 在原点附近局部可积（体积元 $|\xi|^{d-1}d|\xi|$）。由旋转与缩放相容性（直接对（4.3）作变量代换 $\eta = O^T\xi$ 与 $\eta = \lambda\xi$ 亦可验），$\Phi(Ox) = \Phi(x)$ 且 $\Phi(\lambda x) = \lambda^{2-d}\Phi(x)$，故 $\Phi(x) = c_d|x|^{2-d}$；代入 $-\int_{\partial B_r}\frac{\partial\Phi}{\partial\nu}\,dS = 1$ 得 $c_d = \frac{1}{d(d-2)\alpha_d}$。

## 4.1.2 严格验证：求解全空间泊松方程

**定理 4.1（求解全空间泊松方程，全维数 $d \ge 1$）**：设 $f \in C_c^2(\mathbb{R}^d)$，定义
$$u(x) := (\Phi * f)(x) = \int_{\mathbb{R}^d} \Phi(x - y)f(y)\,dy = \int_{\mathbb{R}^d} \Phi(y)f(x - y)\,dy$$
（特别地，$d \ge 3$ 时 $u(x) = \frac{1}{d(d-2)\alpha_d}\int_{\mathbb{R}^d} \frac{f(y)}{|x-y|^{d-2}}\,dy$）。则 $u \in C^2(\mathbb{R}^d)$，且在 $\mathbb{R}^d$ 上满足 $-\Delta u = f$。

**证明**：
1. **$u \in C^2(\mathbb{R}^d)$**：对任意 $d \ge 1$，$\Phi \in L^1_{\mathrm{loc}}(\mathbb{R}^d)$；因 $f \in C_c^2(\mathbb{R}^d)$，差商支集落在统一有界球内且一致收敛，由控制收敛定理可将一、二阶偏导移到 $f$ 上，得 $\partial_{x_i x_j} u(x) = \int_{\mathbb{R}^d} \Phi(y)\partial_{x_i x_j} f(x - y)\,dy$ 连续，故 $u \in C^2(\mathbb{R}^d)$ 且 $\Delta u(x) = \int_{\mathbb{R}^d} \Phi(y)\Delta_y f(x - y)\,dy$。
2. **计算 $\Delta u(x)$**：固定 $x \in \mathbb{R}^d$ 与 $\varepsilon > 0$，取足够大的 $R > \varepsilon$ 使 $y \mapsto f(x - y)$ 在 $B_R(0)$ 外恒为零。拆分积分：
   $$\Delta u(x) = \int_{B_\varepsilon(0)} \Phi(y)\Delta_y f(x - y)\,dy + \int_{V_\varepsilon} \Phi(y)\Delta_y f(x - y)\,dy =: I_\varepsilon + J_\varepsilon,$$
   其中 $V_\varepsilon := B_R(0) \setminus \overline{B_\varepsilon(0)}$。
   - **球内项**：$|I_\varepsilon| \le \|\Delta f\|_{L^\infty}\int_{B_\varepsilon(0)} |\Phi(y)|\,dy \to 0$（$\varepsilon \to 0^+$，由 $\Phi$ 局部可积立得；具体量级在 $d = 1$ 或 $d \ge 3$ 时为 $O(\varepsilon^2)$，$d = 2$ 时为 $O(\varepsilon^2|\log\varepsilon|)$）。
   - **球外项**：在 $V_\varepsilon$ 上应用格林第二公式，注意到 $\Delta\Phi = 0$ 于 $V_\varepsilon$、$f(x - \cdot) = 0$ 于 $\partial B_R(0)$，且 $V_\varepsilon$ 沿内边界 $\partial B_\varepsilon(0)$ 的**外法向单位向量指向小球内部**，即 $\nu(y) = -y/\varepsilon$：
     $$J_\varepsilon = \int_{\partial B_\varepsilon(0)} \Phi(y)\frac{\partial_y f(x - y)}{\partial\nu}\,dS(y) - \int_{\partial B_\varepsilon(0)} f(x - y)\frac{\partial\Phi}{\partial\nu}(y)\,dS(y) =: J_{\varepsilon, 1} + J_{\varepsilon, 2}.$$
     - 对 $J_{\varepsilon, 1}$：$|J_{\varepsilon, 1}| \le \|Df\|_{L^\infty}\int_{\partial B_\varepsilon(0)} |\Phi(y)|\,dS(y) \to 0$（量级在 $d = 1$ 或 $d \ge 3$ 时为 $O(\varepsilon)$，$d = 2$ 时为 $O(\varepsilon|\log\varepsilon|)$）。
     - 对 $J_{\varepsilon, 2}$：由（4.2）与 $\nu(y) = -y/\varepsilon$，在 $\partial B_\varepsilon(0)$ 上恒有 $\frac{\partial\Phi}{\partial\nu}(y) = \nabla\Phi(y)\cdot(-y/\varepsilon) = \frac{1}{d\alpha_d\varepsilon^{d-1}} = \frac{1}{|\partial B_\varepsilon(0)|}$（$d = 1$ 时在 $\pm\varepsilon$ 两处方向导数均为 $+\frac{1}{2}$），故
       $$J_{\varepsilon, 2} = -\frac{1}{|\partial B_\varepsilon(0)|}\int_{\partial B_\varepsilon(0)} f(x - y)\,dS(y) \longrightarrow -f(x) \qquad (\varepsilon \to 0^+).$$

综上，$\Delta u(x) = \lim_{\varepsilon \to 0^+}(I_\varepsilon + J_{\varepsilon, 1} + J_{\varepsilon, 2}) = -f(x)$。$\square$

**注 4.1**：上述证明除 $\Delta\Phi = 0$（$x \ne 0$）外，仅用到了三条对一切 $d \ge 1$ 成立的性质：$\int_{\partial B_r} \frac{\partial\Phi}{\partial n}\,dS = -1$（$n = y/r$ 为球外法向），$\int_{B_r}|\Phi|\,dy \to 0$，以及 $\int_{\partial B_r}|\Phi|\,dS \to 0$（$r \to 0^+$）。

**物理例子（三维静电场与库仑定律）**：当 $d = 3$ 时，$\alpha_3 = \frac{4\pi}{3}$，基本解为 $\Phi(x) = \frac{1}{4\pi|x|}$。静电场的麦克斯韦方程 $\nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0},\ \nabla\times\vec{E} = 0$ 表明无旋场 $\vec{E}$ 存在标量电势；按物理惯例取 $\vec{E} = -\nabla\varphi$ 得 $-\Delta\varphi = \frac{\rho}{\varepsilon_0}$（若取 $\vec{E} = +\nabla\widetilde{\Phi}$ 则 $\Delta\widetilde{\Phi} = \frac{\rho}{\varepsilon_0}$，仅差一负号）。对原点点电荷 $\rho = q\delta_0$，电势 $\varphi(x) = \frac{q}{4\pi\varepsilon_0|x|}$（相应 $\widetilde{\Phi} = -\frac{q}{4\pi\varepsilon_0|x|}$），取负梯度得**库仑定律** $\vec{E}(x) = \frac{q}{4\pi\varepsilon_0|x|^2}\frac{x}{|x|}$——平方反比律本质上是三维空间中 $\nabla\Phi(x) \propto x/|x|^3$ 的几何结果。

---

# 4.2 格林函数与泊松核

本节设 $d \ge 2$，考察区域 $\Omega \subset \mathbb{R}^d$ 上的 Dirichlet 边值问题：
$$-\Delta u = f \quad (\text{于 }\Omega), \qquad u = g \quad (\text{于 }\partial\Omega). \tag{4.4}$$

## 4.2.1 格林函数的定义、表示公式与对称性

**定义（格林函数）**：设 $\Omega \subset \mathbb{R}^d$ 为区域，$x \in \Omega$。若函数 $y \mapsto G(x, y)$（定义于 $\overline{\Omega} \setminus \{x\}$）满足形式边值问题
$$-\Delta_y G(x, y) = \delta_x(y) \quad (\text{于 }\Omega), \qquad G(x, y) = 0 \quad (\text{于 }\partial\Omega), \tag{4.5}$$
则称 $G(x, y)$ 为 $\Omega$ 的**格林函数（Green's function）**。

在经典意义下，（4.5）的**严格等价刻画**为：去掉原点奇异部分 $\Phi(y - x)$ 后，余下的正则函数
$$\phi^x(y) := \Phi(y - x) - G(x, y)$$
可延拓为 $\Omega$ 内调和函数 $\phi^x \in C^2(\Omega) \cap C(\overline{\Omega})$，满足**校正问题**
$$\Delta_y \phi^x(y) = 0 \quad (\text{于 }\Omega), \qquad \phi^x(y) = \Phi(y - x) \quad (\text{于 }\partial\Omega). \tag{4.6}$$
核函数 $K(x, y) := -\frac{\partial G}{\partial\nu_y}(x, y)$（$x \in \Omega,\ y \in \partial\Omega$，其中 $\frac{\partial G}{\partial\nu_y} = \nabla_y G\cdot\nu(y)$）称为 $\Omega$ 的**泊松核（Poisson kernel）**。

*(注：这一等价刻画立即可得两件事：(1) **构造/分解方法**：求一般区域的格林函数，等价于求解校正问题（4.6）并令 $G(x, y) = \Phi(y - x) - \phi^x(y)$；(2) **唯一性**：在有界区域上，若存在两个格林函数，其差消去奇点后在 $\Omega$ 内调和且在 $\partial\Omega$ 上为 $0$，由 §4.3.2 最大值原理立知必相等。)*

**定理（格林表示公式，Evans 定理 12）**：设 $\Omega$ 为有界 $C^1$ 区域且存在格林函数 $G(x, y)$（其正则部分 $\phi^x \in C^2(\Omega) \cap C^1(\overline{\Omega})$）。若 $u \in C^2(\overline{\Omega})$ 满足（4.4），则
$$u(x) = \int_\Omega G(x, y)f(y)\,dy + \int_{\partial\Omega} K(x, y)g(y)\,dS(y) \qquad (x \in \Omega). \tag{4.7}$$

**证明**：固定 $x \in \Omega$，取 $\varepsilon > 0$ 使 $\overline{B_\varepsilon(x)} \subset \Omega$，在挖球区域 $V_\varepsilon := \Omega \setminus \overline{B_\varepsilon(x)}$ 上对 $u(y)$ 与 $G(x, y)$ 应用格林第二公式。因 $\Delta_y G(x, y) = 0$ 于 $V_\varepsilon$、$G(x, y) = 0$ 于 $\partial\Omega$，故
$$-\int_{V_\varepsilon} G(x, y)\Delta u(y)\,dy = \int_{\partial\Omega} u(y)\frac{\partial G}{\partial\nu_y}(x, y)\,dS(y) + \int_{\partial B_\varepsilon(x)}\left(u(y)\frac{\partial G}{\partial\nu_y}(x, y) - G(x, y)\frac{\partial u}{\partial\nu}(y)\right)dS(y),$$
其中 $\partial B_\varepsilon(x)$ 上的法向 $\nu$ 指向球内。代入 $G(x, y) = \Phi(y - x) - \phi^x(y)$（$\phi^x$ 在 $x$ 附近光滑），同定理 4.1 的边界极限计算得：第二项中含 $G$ 的积分趋于 $0$，含 $\frac{\partial G}{\partial\nu_y}$ 的积分趋于 $u(x)$。令 $\varepsilon \to 0^+$ 并代入 $-\Delta u = f$、$u|_{\partial\Omega} = g$ 即得（4.7）。$\square$

**定理 4.5（格林函数的对称性，Evans 定理 13）**：在有界 $C^1$ 区域 $\Omega$ 上，对任意 $x, y \in \Omega$ 且 $x \ne y$，有
$$G(x, y) = G(y, x).$$

**证明**：（形式直觉：对 $G(x, z)$ 与 $G(y, z)$ 套格林第二公式，$G|_{\partial\Omega}=0$ 消去边界项，得 $G(y, x) = \int_\Omega \delta_x(z)G(y, z)\,dz = \int_\Omega G(x, z)\delta_y(z)\,dz = G(x, y)$。）  
严格证明：固定 $x \ne y \in \Omega$，令 $v(z) := G(x, z)$、$w(z) := G(y, z)$。取足够小的 $\varepsilon > 0$ 使 $\overline{B_\varepsilon(x)}, \overline{B_\varepsilon(y)} \subset \Omega$ 不相交，在 $V_\varepsilon := \Omega \setminus (\overline{B_\varepsilon(x)} \cup \overline{B_\varepsilon(y)})$ 上对 $v, w$ 用格林第二公式。因 $v, w$ 在 $V_\varepsilon$ 内调和且在 $\partial\Omega$ 上为 $0$，只剩两个小球面积分（法向 $\nu$ 指向各球内部）：
$$\int_{\partial B_\varepsilon(x)}\left(\frac{\partial v}{\partial\nu}w - \frac{\partial w}{\partial\nu}v\right)dS(z) + \int_{\partial B_\varepsilon(y)}\left(\frac{\partial v}{\partial\nu}w - \frac{\partial w}{\partial\nu}v\right)dS(z) = 0.$$
在 $\partial B_\varepsilon(x)$ 上，$w$ 光滑而 $v(z) = \Phi(z - x) - \phi^x(z)$，同定理 4.1 计算得第一项趋于 $w(x) - 0 = w(x)$；同理第二项趋于 $0 - v(y) = -v(y)$。令 $\varepsilon \to 0^+$ 得 $w(x) = v(y)$，即 $G(y, x) = G(x, y)$。$\square$

---

## 4.2.2 特殊区域的显式格林函数与泊松公式

### 情形 1：半空间 $\Omega = \mathbb{R}^d_+ := \{x = (x_1, \widetilde{x}) \in \mathbb{R}^d : x_1 > 0\}$

对 $x = (x_1, \widetilde{x}) \in \mathbb{R}^d_+$，取其关于边界 $\{x_1 = 0\}$ 的镜像反射点 $\overline{x} := (-x_1, \widetilde{x}) \notin \overline{\mathbb{R}^d_+}$。取校正函数 $\phi^x(y) := \Phi(y - \overline{x})$，即得半空间格林函数：
$$G(x, y) = \Phi(y - x) - \Phi(y - \overline{x}) \qquad (x, y \in \mathbb{R}^d_+,\ x \ne y).$$
验证定义（4.6）：因 $\overline{x} \notin \overline{\mathbb{R}^d_+}$，$\Delta_y \phi^x = 0$ 于 $\mathbb{R}^d_+$；且 $y = (0, \widetilde{y}) \in \partial\mathbb{R}^d_+$ 时 $|y - x| = |y - \overline{x}|$，故 $G(x, y) = 0$。

计算泊松核：在 $\partial\mathbb{R}^d_+ = \{y_1 = 0\}$ 上外法向为 $\nu = (-1, 0, \dots, 0)$，故 $K = -\frac{\partial G}{\partial\nu_y} = +\partial_{y_1} G$。由（4.2）并在 $y_1 = 0$ 处取值（此时 $|y - x| = |y - \overline{x}| = (x_1^2 + |\widetilde{x} - \widetilde{y}|^2)^{1/2}$）：
$$K(x, \widetilde{y}) = -\left.\frac{1}{d\alpha_d}\left(\frac{y_1 - x_1}{|y - x|^d} - \frac{y_1 + x_1}{|y - \overline{x}|^d}\right)\right|_{y_1 = 0} = \frac{2x_1}{d\alpha_d\bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{d/2}} \qquad (x \in \mathbb{R}^d_+,\ \widetilde{y} \in \mathbb{R}^{d-1}). \tag{4.8}$$
（$d = 2$ 时 $K(x, y_2) = \frac{1}{\pi}\frac{x_1}{x_1^2 + (x_2 - y_2)^2}$，即复分析中的半平面泊松核。）对应**半空间泊松公式**：
$$u(x) = \int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})g(\widetilde{y})\,d\widetilde{y} = \frac{2x_1}{d\alpha_d}\int_{\mathbb{R}^{d-1}} \frac{g(\widetilde{y})}{\bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{d/2}}\,d\widetilde{y}. \tag{4.9}$$

由于 $\mathbb{R}^d_+$ 无界，下面直接验证（4.9）是解。先验证归一化：

**引理（半空间泊松核积分为 $1$）**：对任意 $x \in \mathbb{R}^d_+$，$\displaystyle\int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})\,d\widetilde{y} = 1$。

**证明**：固定 $x \in \mathbb{R}^d_+$，取 $R > 2|x|$，在有界半圆球 $U_R := B_R(0) \cap \mathbb{R}^d_+$ 上对常值函数 $u \equiv 1$ 与半空间格林函数 $G(x, y)$ 套用挖球格林第二公式（同（4.7）推导）。$\partial U_R$ 由底面盘 $D_R := \{y_1 = 0, |\widetilde{y}| \le R\}$（其上 $G = 0$）和半球面 $S_R^+ := \partial B_R(0) \cap \mathbb{R}^d_+$ 组成，得
$$1 = \int_{D_R} K(x, \widetilde{y})\,d\widetilde{y} - \int_{S_R^+} \frac{\partial G}{\partial\nu_y}(x, y)\,dS(y).$$
对 $y \in S_R^+$，连接 $x$ 与 $\overline{x}$ 的线段上任意点 $z$ 均满足 $|y - z| \ge R - |x| > R/2$；由 $|D^2\Phi(w)| \le C|w|^{-d}$ 与中值定理得 $|\nabla_y G(x, y)| = |\nabla_y\Phi(y - x) - \nabla_y\Phi(y - \overline{x})| \le C|x - \overline{x}|R^{-d} = O(R^{-d})$。因 $|S_R^+| = O(R^{d-1})$，半球面积分为 $O(R^{-1}) \to 0$。令 $R \to \infty$ 即得证。$\square$

**命题 4.4（半空间泊松公式的严格验证）**：设 $g \in C_b(\mathbb{R}^{d-1})$，由（4.9）定义 $u$。则：
1. $u \in C^\infty(\mathbb{R}^d_+) \cap L^\infty(\mathbb{R}^d_+)$ 且 $\Delta u = 0$ 于 $\mathbb{R}^d_+$；
2. 对每个 $\widetilde{y}_0 \in \mathbb{R}^{d-1}$，有 $\displaystyle\lim_{\mathbb{R}^d_+ \ni x \to (0, \widetilde{y}_0)} u(x) = g(\widetilde{y}_0)$；
3. $u$ 是半空间 Dirichlet 问题的**唯一有界解**（去掉有界性则不唯一：对任意 $k \in \mathbb{R}$，$\widetilde{u}(x) = u(x) + k x_1$ 也是满足相同边值的调和函数）。

**证明**：
1. **光滑、调和与有界**：由反射等距 $|y - \overline{x}| = |\overline{y} - x|$ 直接有 $G(x, y) = \Phi(x - y) - \Phi(x - \overline{y})$，故对固定 $x \in \mathbb{R}^d_+$ 与靠近 $(0, \widetilde{y})$ 的 $y$，$G$ 关于 $(x, y)$ 光滑且 $\Delta_x G(x, y) = 0$；对 $y_1$ 求偏导并令 $y_1 = 0$ 得 $\Delta_x K(x, \widetilde{y}) = 0$。在任意紧子集 $E \Subset \mathbb{R}^d_+$ 上，$|D_x^\alpha K(x, \widetilde{y})| \le C_{\alpha, E}(1 + |\widetilde{y}|)^{-d}$ 对 $\widetilde{y} \in \mathbb{R}^{d-1}$ 一致可积，结合 $g$ 有界可在积分号下任意求导，得 $u \in C^\infty(\mathbb{R}^d_+)$ 且 $\Delta u = 0$。由 $K > 0$ 与引理即得 $|u(x)| \le \|g\|_{L^\infty}$。
2. **边界极限（逼近恒等元）**：固定 $\widetilde{y}_0 \in \mathbb{R}^{d-1}$ 与 $\varepsilon > 0$，取 $\delta > 0$ 使 $|\widetilde{y} - \widetilde{y}_0| < \delta \implies |g(\widetilde{y}) - g(\widetilde{y}_0)| < \varepsilon$。由 $\int K = 1$ 拆分积分：
   $$|u(x) - g(\widetilde{y}_0)| \le \int_{|\widetilde{y}-\widetilde{y}_0|<\delta} K(x,\widetilde{y})|g(\widetilde{y}) - g(\widetilde{y}_0)|\,d\widetilde{y} + \int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta} K(x,\widetilde{y})|g(\widetilde{y}) - g(\widetilde{y}_0)|\,d\widetilde{y} \le \varepsilon + 2\|g\|_{L^\infty}\int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta} K(x,\widetilde{y})\,d\widetilde{y}.$$
   当 $|\widetilde{x} - \widetilde{y}_0| < \delta/2$ 且 $|\widetilde{y} - \widetilde{y}_0| \ge \delta$ 时，$|\widetilde{x} - \widetilde{y}| \ge \frac{1}{2}|\widetilde{y} - \widetilde{y}_0|$，故
   $$\int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta} K(x,\widetilde{y})\,d\widetilde{y} \le \frac{2^{d+1}x_1}{d\alpha_d}\int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta} \frac{d\widetilde{y}}{|\widetilde{y}-\widetilde{y}_0|^d} = C_\delta x_1 \longrightarrow 0 \qquad (x_1 \to 0^+)$$
   （在 $\mathbb{R}^{d-1}$ 上球坐标体积元为 $r^{d-2}dr$，$\int_\delta^\infty r^{-2}\,dr = \delta^{-1} < \infty$）。于是 $\limsup_{x\to(0,\widetilde{y}_0)}|u(x)-g(\widetilde{y}_0)| \le \varepsilon$，由 $\varepsilon$ 任意即证。
3. **唯一性**：见 §4.3.4 Liouville 定理之后的补证。$\square$

---

### 情形 2：球 $\Omega = B_R(0)$

对 $x \in \mathbb{R}^d \setminus \{0\}$，定义其关于球面 $\partial B_R(0)$ 的**反演点** $\overline{x} := \frac{R^2}{|x|^2}x$（$x \in B_R(0)\setminus\{0\}$ 时 $|\overline{x}| = \frac{R^2}{|x|} > R$，落在球外）。

**引理 4.3（阿波罗尼斯球 / 圆）**：若 $y \in \partial B_R(0)$ 且 $x \in \mathbb{R}^d \setminus \{0\}$，则 $\displaystyle\frac{|y - x|}{|y - \overline{x}|} = \frac{|x|}{R}$，即 $\left|\frac{|x|}{R}(y - \overline{x})\right| = |y - x|$。

**证明**：展开平方并代入 $|y|^2 = R^2$、$\frac{|x|^2}{R^2}\overline{x} = x$ 与 $\frac{|x|^2}{R^2}|\overline{x}|^2 = R^2$：
$$|y - x|^2 - \frac{|x|^2}{R^2}|y - \overline{x}|^2 = \left(1 - \frac{|x|^2}{R^2}\right)R^2 + |x|^2 - R^2 - 2y\cdot\left(x - x\right) = 0. \qquad \square$$

**验证球的格林函数**：对 $x \in B_R(0) \setminus \{0\}$ 取校正函数 $\phi^x(y) := \Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right)$（$x = 0$ 时取常数 $\phi^0(y) := \Phi(R)$），得
$$G(x, y) = \begin{cases}
\Phi(y - x) - \Phi\!\left(\dfrac{|x|}{R}(y - \overline{x})\right), & x \in B_R(0)\setminus\{0\}, \\[8pt]
\Phi(y) - \Phi(R), & x = 0.
\end{cases} \tag{4.10}$$
验证定义（4.6）：因 $\overline{x} \notin \overline{B_R(0)}$，$y \mapsto \Phi(y - \overline{x})$ 在 $B_R(0)$ 内调和，而 $d \ge 3$ 时 $\phi^x(y) = \left(\frac{|x|}{R}\right)^{2-d}\Phi(y - \overline{x})$、$d = 2$ 时 $\phi^x(y) = \Phi(y - \overline{x}) - \frac{1}{2\pi}\log\frac{|x|}{R}$，均调和；当 $y \in \partial B_R(0)$ 时由引理 4.3 得 $G(x, y) = 0$。（顺便展开 $\frac{|x|^2}{R^2}|y - \overline{x}|^2 = \frac{|x|^2|y|^2}{R^2} - 2x\cdot y + R^2$ 关于 $x, y$ 对称，直接可见 $G(x, y) = G(y, x)$。）

**计算球的泊松核**：对 $x \in B_R(0)\setminus\{0\}$ 与 $y \in \partial B_R(0)$，由（4.2）、$\frac{|x|^2}{R^2}\overline{x}_j = x_j$ 及引理 4.3 得
$$\partial_{y_j}\Phi(y - x) = -\frac{1}{d\alpha_d}\frac{y_j - x_j}{|y - x|^d}, \qquad \partial_{y_j}\phi^x(y) = -\frac{1}{d\alpha_d}\frac{\frac{|x|^2}{R^2}y_j - x_j}{|y - x|^d}.$$
在 $\partial B_R(0)$ 上外法向 $\nu(y) = y/R$，代入作点积并利用 $\sum_{j=1}^d y_j^2 = R^2$：
$$\frac{\partial G}{\partial\nu_y}(x, y) = -\frac{1}{d\alpha_d R|y - x|^d}\sum_{j=1}^d y_j\left(1 - \frac{|x|^2}{R^2}\right)y_j = -\frac{R^2 - |x|^2}{d\alpha_d R|x - y|^d}$$
（$x = 0$ 时直接算得 $-\frac{1}{d\alpha_d R^{d-1}}$，与上式一致）。从而得**球 $B_R(0)$ 的泊松核与泊松公式**：
$$K(x, y) = \frac{R^2 - |x|^2}{d\alpha_d R|x - y|^d}, \qquad u(x) = \frac{R^2 - |x|^2}{d\alpha_d R}\int_{\partial B_R(0)} \frac{g(y)}{|x - y|^d}\,dS(y) \quad (x \in B_R(0)). \tag{4.11}$$

**定理（球上的泊松公式，Evans 定理 15 与注 4.2）**：设 $g \in C(\partial B_R(0))$，由（4.11）定义 $u$。则 $u \in C^\infty(B_R(0)) \cap C(\overline{B_R(0)})$ 是球 $B_R(0)$ 上 Dirichlet 问题 $-\Delta u = 0$、$u|_{\partial B_R} = g$ 的唯一解。

**证明**：对常值函数 $u \equiv 1$ 代入有界域格林表示公式（4.7）立得 $\int_{\partial B_R(0)} K(x, y)\,dS(y) = 1$（且 $K > 0$）。由球格林函数的对称性，$y$ 在 $\partial B_R(0)$ 附近时 $\Delta_x G(x, y) = 0$，求外法导即得 $\Delta_x K(x, y) = 0$，积分号下求导知 $u \in C^\infty(B_R(0))$ 且 $\Delta u = 0$。对边界极限，任取 $y_0 \in \partial B_R(0)$ 与 $\delta > 0$，当 $|x - y_0| < \delta/2$ 时在尾部 $\{y \in \partial B_R : |y - y_0| \ge \delta\}$ 上有 $|x - y| \ge \delta/2$，故
$$\int_{\partial B_R(0) \cap \{|y - y_0| \ge \delta\}} K(x, y)\,dS(y) \le \frac{R^2 - |x|^2}{d\alpha_d R(\delta/2)^d}|\partial B_R(0)| \longrightarrow 0 \qquad (x \to y_0),$$
同命题 4.4 的逼近恒等元论证立得 $\lim_{x \to y_0} u(x) = g(y_0)$。唯一性由后文定理 4.9 给出。$\square$

---

# 4.3 调和函数

若 $u \in C^2(\Omega)$ 且 $\Delta u = 0$ 于开集 $\Omega \subset \mathbb{R}^d$，则称 $u$ 为**调和函数**。

## 4.3.1 平均值性质与自动光滑性

**定理 4.6（平均值性质及其 $C^2$ 逆命题）**：设 $u \in C^2(\Omega)$。则 $u$ 在 $\Omega$ 中调和，当且仅当对任意满足 $\overline{B_r(x)} \subset \Omega$ 的球，有
$$u(x) = \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS = \frac{1}{|B_r(x)|}\int_{B_r(x)} u\,dy. \tag{4.12}$$

**证明**：固定 $x \in \Omega$，对 $0 < r < \operatorname{dist}(x, \partial\Omega)$ 令 $\phi(r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u(y)\,dS(y) = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} u(x + r\omega)\,dS(\omega)$。对 $r$ 求导并套散度定理（对 $\omega$ 求散度多出一个因子 $r$）：
$$\phi'(r) = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} \nabla u(x + r\omega)\cdot\omega\,dS(\omega) = \frac{r}{d\alpha_d}\int_{B_1(0)} \Delta u(x + r\omega)\,d\omega = \frac{r}{d|B_r(x)|}\int_{B_r(x)} \Delta u(y)\,dy.$$
- **（$\Rightarrow$）** $\Delta u = 0 \implies \phi'(r) \equiv 0$，由连续性 $\phi(r) = \lim_{s \to 0^+}\phi(s) = u(x)$；再由球坐标积分得 $\int_{B_r(x)} u\,dy = \int_0^r u(x)\,d\alpha_d s^{d-1}\,ds = \alpha_d r^d u(x) = |B_r(x)|u(x)$。
- **（$\Leftarrow$）** 反设存在 $x \in \Omega$ 使 $\Delta u(x) > 0$（负情形同理），由连续性在某个小球 $\overline{B_r(x)} \subset \Omega$ 上 $\Delta u > 0$，则上式给出 $\phi'(r) > 0$，与 $\phi$ 常值矛盾。$\square$

**命题 4.7（自动光滑性）**：若 $u \in C(\Omega)$ 满足（4.12）的球面平均值性质，则 $u \in C^\infty(\Omega)$ 且在 $\Omega$ 中调和。特别地，**任意调和函数自动属于 $C^\infty(\Omega)$**。

**证明**：取径向对称非负磨光核 $\eta \in C_c^\infty(B_1(0))$ 满足 $\int_{B_1(0)} \eta = 1$（例如 $\eta(y) = c\exp\!\left(\frac{1}{|y|^2 - 1}\right)$ 于 $|y| < 1$，其余处为 $0$），令 $\eta_\varepsilon(y) := \varepsilon^{-d}\eta(y/\varepsilon)$（记为 $\widetilde{\eta}_\varepsilon(|y|)$）。在 $\Omega_\varepsilon := \{x \in \Omega : \operatorname{dist}(x, \partial\Omega) > \varepsilon\}$ 上，$u_\varepsilon := u * \eta_\varepsilon \in C^\infty(\Omega_\varepsilon)$；另一方面，由球坐标与球面平均值性质：
$$u_\varepsilon(x) = \int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)\left(\int_{\partial B_r(0)} u(x - y)\,dS(y)\right)dr = u(x)\int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)|\partial B_r(0)|\,dr = u(x)\int_{B_\varepsilon(0)} \eta_\varepsilon = u(x).$$
故对任意 $\varepsilon > 0$ 有 $u = u_\varepsilon \in C^\infty(\Omega_\varepsilon)$，即 $u \in C^\infty(\Omega)$，再由定理 4.6 逆命题知 $u$ 调和。$\square$

---

## 4.3.2 最大值原理与唯一性

**注 4.3（连通性）**：开集 $\Omega$ 连通，是指若 $\Omega = A \cup B$ 为两个不交相对开集之并，则 $A = \varnothing$ 或 $B = \varnothing$（等价地，既开又闭的子集只有 $\varnothing$ 与 $\Omega$）。

**定理 4.8（调和函数的最大值原理）**：设 $\Omega \subset \mathbb{R}^d$ 为有界开集，$u \in C^2(\Omega) \cap C(\overline{\Omega})$ 在 $\Omega$ 中调和，则：
1. **（弱最大值原理）** $\max_{\overline{\Omega}} u = \max_{\partial\Omega} u$；
2. **（强最大值原理）** 若 $\Omega$ 连通且存在内点 $x_0 \in \Omega$ 使 $u(x_0) = \max_{\overline{\Omega}} u$，则 $u$ 在 $\Omega$ 中为常数。（将 $u$ 换为 $-u$ 得最小值原理。）

**证明**：先证（2）：记 $M := \max_{\overline{\Omega}} u$，$A := \{x \in \Omega : u(x) = M\}$。则 $x_0 \in A \ne \varnothing$ 且由连续性 $A$ 在 $\Omega$ 中相对闭。对任意 $x \in A$ 与 $\overline{B_r(x)} \subset \Omega$，由 $M = u(x) = \frac{1}{|B_r(x)|}\int_{B_r(x)} u\,dy \le M$ 与 $u \le M$ 连续，必有 $u \equiv M$ 于 $B_r(x)$，即 $B_r(x) \subset A$，故 $A$ 开。由连通性得 $A = \Omega$。  
再推（1）：由紧致性 $u$ 在某点 $x_0 \in \overline{\Omega}$ 达最大值 $M$；若 $x_0 \in \Omega$，对其所在连通分支应用（2）并由连续性延拓至该分支边界（含于 $\partial\Omega$）即得 $\max_{\partial\Omega} u = M$。$\square$

**定理 4.9（有界域泊松方程解的唯一性）**：设 $\Omega$ 为有界开集，边值问题 $-\Delta u = f$ 于 $\Omega$、$u = g$ 于 $\partial\Omega$ 在 $C^2(\Omega) \cap C(\overline{\Omega})$ 中至多有一个解。

**证明**：对两解之差 $\pm(u_1 - u_2)$ 应用定理 4.8（1）即得 $u_1 - u_2 \equiv 0$。$\square$

不依赖平均值性质，弱最大值原理可推广到含非负零阶项的算子（合并原讲义重复的命题 4.10 与引理 4.19）：

**命题 4.10 / 引理 4.19（含零阶项算子的弱最大值原理）**：设 $\Omega \subset \mathbb{R}^d$ 为有界开集，$(Lu)(x) := -\Delta u(x) + c(x)u(x)$，其中 $c \in C(\Omega)$ 且 $c \ge 0$。若 $u \in C^2(\Omega) \cap C(\overline{\Omega})$ 满足 $Lu \le 0$ 于 $\Omega$，则
$$\max_{\overline{\Omega}} u \le \max_{\partial\Omega} u^+, \qquad u^+ := \max(u, 0). \tag{4.13}$$

**证明**：
- **严格情形 $Lu < 0$**：令 $x_0 \in \overline{\Omega}$ 为 $u$ 的最大值点。若 $x_0 \in \partial\Omega$ 或 $u(x_0) \le 0$ 则平凡；若 $x_0 \in \Omega$ 且 $u(x_0) > 0$，则 $\operatorname{Hess} u(x_0) \le 0 \implies -\Delta u(x_0) \ge 0$，又 $c(x_0)u(x_0) \ge 0$，故 $Lu(x_0) \ge 0$，矛盾。
- **一般情形 $Lu \le 0$（两种等价方法）**：
  - *方法一（限制到正集消去 $c$，Evans 做法）*：记 $V := \{x \in \Omega : u(x) > 0\}$。若 $V \ne \varnothing$，在 $V$ 上有 $-\Delta u = Lu - cu \le 0$；对 $v_\varepsilon(x) := u(x) + \varepsilon|x|^2$（$\varepsilon > 0$）有 $-\Delta v_\varepsilon = -\Delta u - 2d\varepsilon < 0$，由严格情形得 $\max_{\overline{V}} v_\varepsilon = \max_{\partial V} v_\varepsilon$，令 $\varepsilon \to 0^+$ 即得 $\max_{\overline{V}} u = \max_{\partial V} u \le \max_{\partial\Omega} u^+$。
  - *方法二（非正指数扰动）*：取常数 $M$ 使 $\Omega$ 上恒有 $e^{x_1} - M \le 0$，令 $u_\varepsilon(x) := u(x) + \varepsilon(e^{x_1} - M)$（$\varepsilon > 0$），则 $Lu_\varepsilon = Lu - \varepsilon e^{x_1} + c\varepsilon(e^{x_1} - M) < 0$。由严格情形得 $\max_{\overline{\Omega}} u_\varepsilon \le \max_{\partial\Omega} u_\varepsilon^+$，令 $\varepsilon \to 0^+$ 得（4.13）。$\square$

*(注：不可直接取 $u - \varepsilon|x|^2$，因其 $-\Delta$ 为 $+2d\varepsilon > 0$ 符号反了；也不可对 $L$ 直接取 $u + \varepsilon|x|^2$，因 $+c\varepsilon|x|^2$ 可能压过 $-2d\varepsilon$。)*

---

## 4.3.3 对比：热方程的平均值性质

以热核 $G(t, x) := (4\pi t)^{-d/2}\exp\!\left(-\frac{|x|^2}{4t}\right)$（$t > 0$）的等值面定义时空中的**热球**：
$$E(t, x; r) := \left\{(s, y) \in \mathbb{R}^{d+1} : s \le t,\ G(t - s, x - y) \ge \frac{1}{r^d}\right\}.$$

**定理 4.11（热方程的平均值公式，Evans §2.3.2 定理 3）**：设 $u \in C^{1,2}(\Omega_T)$ 在抛物柱体 $\Omega_T := \Omega \times (0, T]$ 上满足 $u_t = \Delta u$。则对任意 $E(t, x; r) \subset \Omega_T$，有
$$u(t, x) = \frac{1}{4r^d}\iint_{E(t, x; r)} u(s, y)\frac{|x - y|^2}{(t - s)^2}\,dy\,ds.$$

**说明**：积分区域全在 $s \le t$，体现热传导的因果性。证明骨架与定理 4.6 平行（详证见 Evans §2.3.2 定理 3）：平移至 $(0, 0)$，对 $\phi(r) := \frac{1}{r^d}\iint_{E(0,0;r)} u(s,y)\frac{|y|^2}{s^2}\,dy\,ds$ 作抛物缩放 $(s, y) \mapsto (r^2 s, r y)$ 后对 $r$ 求导，引入在 $\partial E(0,0;r)\setminus\{(0,0)\}$ 上为零的辅助函数 $\psi(s, y) := -\frac{d}{2}\log(-4\pi s) + \frac{|y|^2}{4s} + d\log r$ 分部积分证得 $\phi'(r) = 0$，最后算得归一化常数 $\iint_{E(0,0;1)} \frac{|y|^2}{s^2}\,dy\,ds = 4$。

---

## 4.3.4 导数的局部估计、解析性、Liouville 定理与 Harnack 不等式

**定理 4.12（调和函数导数的局部估计）**：设 $u$ 在 $\Omega \subset \mathbb{R}^d$ 中调和。则对所有 $B_r(x_0) \subset \Omega$ 及 $|\alpha| = k$ 的多重指标 $\alpha$，有
$$|D^\alpha u(x_0)| \le \frac{c_k}{r^{d+k}}\|u\|_{L^1(B_r(x_0))}, \qquad c_0 = \frac{1}{\alpha_d},\quad c_k = \frac{(2^{d+1}dk)^k}{\alpha_d} \ (k \ge 1). \tag{4.14}$$

**证明**：对 $k$ 归纳。$k = 0$ 直接来自实心球平均值性质。  
对任意调和函数 $v$ 与 $B_s(x_0) \subset \Omega$，因 $\partial_{x_j} v$ 亦调和，由实心球平均值与散度定理得
$$|\partial_{x_j} v(x_0)| = \frac{1}{|B_s(x_0)|}\left|\int_{\partial B_s(x_0)} v\,\nu_j\,dS\right| \le \frac{|\partial B_s(x_0)|}{|B_s(x_0)|}\|v\|_{L^\infty(\partial B_s(x_0))} = \frac{d}{s}\|v\|_{L^\infty(\partial B_s(x_0))}. \tag{4.15}$$
- **$k = 1$**：在（4.15）中取 $v = u,\ s = r/2$；对任意 $x \in \partial B_{r/2}(x_0)$ 有 $B_{r/2}(x) \subset B_r(x_0)$，由 $k = 0$ 得 $|u(x)| \le \frac{2^d}{\alpha_d r^d}\|u\|_{L^1(B_r(x_0))}$，代入（4.15）即得 $|\partial_{x_j} u(x_0)| \le \frac{2^{d+1}d}{\alpha_d r^{d+1}}\|u\|_{L^1(B_r(x_0))}$。
- **归纳步（$k \ge 2$）**：写 $D^\alpha u = \partial_{x_j}(D^\beta u)$（$|\beta| = k - 1$）。对 $v = D^\beta u$ 在 $B_s(x_0)$ 上用（4.15），对 $x \in \partial B_s(x_0)$ 在 $B_{r-s}(x) \subset B_r(x_0)$ 上用归纳假设，得 $|D^\alpha u(x_0)| \le \frac{d\cdot c_{k-1}}{s(r - s)^{d+k-1}}\|u\|_{L^1(B_r(x_0))}$。取 $s = \frac{r}{k}$、$r - s = \frac{k-1}{k}r$，系数化为
  $$\frac{d\cdot c_{k-1}}{(r/k)\bigl(\frac{k-1}{k}r\bigr)^{d+k-1}} = \frac{2^{(d+1)(k-1)} d^k k^k}{\alpha_d r^{d+k}}\left(\frac{k}{k-1}\right)^d < \frac{(2^{d+1}dk)^k}{\alpha_d r^{d+k}} = \frac{c_k}{r^{d+k}}$$
  （因为 $k \ge 2$ 时 $\left(\frac{k}{k-1}\right)^d \le 2^d < 2^{d+1}$），归纳完成。$\square$

### 定理 4.12 的三个应用

**应用 1：调和函数的实解析性（Evans 定理 10）**：若 $u$ 在 $\Omega$ 中调和，则 $u$ 在 $\Omega$ 中实解析（不仅 Taylor 级数收敛，且余项 $R_N(x) \to 0$）。

**证明**：固定 $x_0 \in \Omega$，令 $r := \frac{1}{4}\operatorname{dist}(x_0, \partial\Omega)$，$M := \frac{1}{\alpha_d r^d}\|u\|_{L^1(B_{2r}(x_0))}$。对任意 $x \in B_r(x_0)$ 有 $B_r(x) \subset B_{2r}(x_0) \subset \Omega$，由定理 4.12 结合初等不等式 $k^k \le e^k k!$（因 $e^k > \frac{k^k}{k!}$）与 $k! \le d^k\alpha!$（因 $d^k = \sum_{|\alpha|=k}\frac{k!}{\alpha!}$），得一致导数界：
$$\|D^\alpha u\|_{L^\infty(B_r(x_0))} \le M\left(\frac{2^{d+1}d^2 e}{r}\right)^{|\alpha|}\alpha!.$$
对 $g(\tau) := u(x_0 + \tau(x - x_0))$ 写带 Lagrange 余项的 $N$ 阶 Taylor 展开，得 $R_N(x) = \sum_{|\alpha|=N}\frac{D^\alpha u(x_0 + \theta(x - x_0))}{\alpha!}(x - x_0)^\alpha$（$\theta \in [0, 1]$）。当 $|x - x_0| < \rho := \frac{r}{2^{d+2}d^3 e} < r$ 时，因阶数为 $N$ 的多重指标个数不超过 $d^N$，有
$$|R_N(x)| \le \sum_{|\alpha|=N} M\left(\frac{2^{d+1}d^2 e}{r}\right)^N \left(\frac{r}{2^{d+2}d^3 e}\right)^N \le M d^N\cdot\frac{1}{(2d)^N} = \frac{M}{2^N} \longrightarrow 0 \qquad (N \to \infty). \qquad \square$$

**应用 2：定理 4.13（Liouville 定理）**：若 $u$ 在全空间 $\mathbb{R}^d$ 中调和且有界，则 $u$ 为常数。

**证明**：对任意 $x_0 \in \mathbb{R}^d$ 与 $r > 0$，由定理 4.12（$k = 1$）得 $|\nabla u(x_0)| \le \frac{\sqrt{d}\,c_1\alpha_d}{r}\|u\|_{L^\infty(\mathbb{R}^d)} \to 0$（$r \to \infty$），故 $\nabla u \equiv 0$。$\square$

**补证命题 4.4（3）（半空间有界调和解唯一性）**：设 $w \in C^2(\mathbb{R}^d_+) \cap C(\overline{\mathbb{R}^d_+})$ 有界调和且 $w(0, \widetilde{x}) = 0$。作奇延拓 $\widetilde{w}(x_1, \widetilde{x}) := w(x_1, \widetilde{x})$（$x_1 > 0$）、$0$（$x_1 = 0$）、$-w(-x_1, \widetilde{x})$（$x_1 < 0$），则 $\widetilde{w} \in C(\mathbb{R}^d)$ 有界且在 $\{x_1 \ne 0\}$ 调和。对任意 $x_0 = (0, \widetilde{x}_0)$ 与球 $B_r(x_0)$，用球泊松公式（4.11）以边界值 $\widetilde{w}|_{\partial B_r(x_0)}$ 造调和函数 $v$；因边值与球泊松核的奇偶对称性，$v$ 关于 $x_1$ 为奇函数，故 $v = 0$ 于 $\{x_1 = 0\} \cap B_r(x_0)$。在半圆球 $B_r^+(x_0)$ 上，$v$ 与 $w$ 调和且整个边界取值一致，由定理 4.9 得 $v \equiv w$，再由奇对称性得 $v \equiv \widetilde{w}$ 于 $B_r(x_0)$。从而 $\widetilde{w}$ 在全空间 $\mathbb{R}^d$ 调和且有界，由定理 4.13 及 $\widetilde{w}(0, \widetilde{x}) = 0$ 得 $w \equiv 0$。$\square$

**应用 3：命题 4.14（全空间泊松方程有界解刻画）**：设 $f \in C_c^2(\mathbb{R}^d)$ 且 $d \ge 3$，则 $-\Delta u = f$ 于 $\mathbb{R}^d$ 的全部有界 $C^2$ 解恰为 $u(x) = (\Phi * f)(x) + c$（$c$ 为常数）。

**证明**：$d \ge 3$ 时 $\Phi(x) = c_d|x|^{2-d} \to 0$（$|x| \to \infty$），结合 $f$ 紧支集知 $u_0 := \Phi * f$ 有界且由定理 4.1 为解；任意另一有界解与 $u_0$ 之差全空间有界调和，由定理 4.13 为常数。$\square$  
*(注：$d = 2$ 时 $\Phi(x) = -\frac{1}{2\pi}\log|x|$ 在无穷远发散，若 $\int_{\mathbb{R}^2} f \ne 0$ 则 $\Phi * f$ 无界。)*

### Harnack 不等式

**定理 4.15（Harnack 不等式）**：设 $u \ge 0$ 在 $\Omega \subset \mathbb{R}^d$ 中调和，$V \Subset \Omega$（$V \subset \overline{V} \subset \Omega$ 且 $\overline{V}$ 紧致）为连通开集。则存在仅依赖 $V$（与 $\Omega, d$）、与 $u$ 无关的常数 $C = C(V) \ge 1$，使
$$\sup_V u \le C \inf_V u.$$

**证明**：令 $r := \frac{1}{4}\operatorname{dist}(V, \partial\Omega) > 0$。对任意距 $\partial\Omega$ 均大于 $2r$ 且 $|p - q| \le r$ 的两点 $p, q \in \Omega$，有 $B_r(q) \subset B_{2r}(p) \subset \Omega$；由 $u \ge 0$ 与实心球平均值性质：
$$u(p) = \frac{1}{\alpha_d(2r)^d}\int_{B_{2r}(p)} u\,dz \ge \frac{1}{2^d\alpha_d r^d}\int_{B_r(q)} u\,dz = 2^{-d} u(q).$$
因 $\overline{V}$ 紧致，用有限个半径 $r/2$ 的开球 $\{B_{r/2}(z_j)\}_{j=1}^N$（$z_j \in \overline{V}$）覆盖 $\overline{V}$（球内各点距 $\partial\Omega$ 均 $\ge \frac{7}{2}r > 2r$）。因 $V$ 连通，这族球的邻接图连通，故对任意 $x, y \in V$ 存在不重复球链（长度 $m \le N$）连接 $x$ 与 $y$；在相邻球交点取点列 $w_0 = x, w_1, \dots, w_m = y$，每对相邻点同在一球内故 $|w_{i-1} - w_i| < r$，重复应用上式 $m \le N$ 次即得 $u(x) \le 2^{dN} u(y)$，取 $C = 2^{dN}$ 即证。$\square$

---

# 4.4 $L^2$ 稳定性（能量方法）

考察方程
$$-\Delta u + c(x)u = f \quad (\text{于 }\Omega), \qquad u = 0 \quad (\text{于 }\partial\Omega), \tag{4.16}$$
其中 $c \in C(\Omega)$ 满足 $c \ge 0$。先自洽证经典情形的 Poincaré 不等式（呼应后文定理 4.28）：

**引理（经典 Poincaré 不等式）**：设 $\Omega \subset [0, L] \times \mathbb{R}^{d-1}$ 为有界开集，$u \in C^1(\Omega) \cap C(\overline{\Omega})$ 且 $u|_{\partial\Omega} = 0$，则
$$\int_\Omega |u(x)|^2\,dx \le L^2 \int_\Omega |\nabla u(x)|^2\,dx. \tag{4.17}$$

**证明**：对任意 $(x_1, \widetilde{x}) \in \Omega$，令 $a := \sup\{s < x_1 : (s, \widetilde{x}) \notin \Omega\}$，则 $0 \le a < x_1$，$(a, \widetilde{x}) \in \partial\Omega$（故 $u(a, \widetilde{x}) = 0$）且线段 $(a, x_1) \times \{\widetilde{x}\} \subset \Omega$。由微积分基本定理与 Cauchy–Schwarz：
$$|u(x_1, \widetilde{x})|^2 = \left|\int_a^{x_1} \partial_{x_1} u(s, \widetilde{x})\,ds\right|^2 \le L \int_{\{s : (s, \widetilde{x}) \in \Omega\}} |\nabla u(s, \widetilde{x})|^2\,ds.$$
先对 $x_1$（区间总长 $\le L$）积分、再对 $\widetilde{x} \in \mathbb{R}^{d-1}$ 积分即得（4.17）。$\square$

**命题 4.16（$L^2$ 稳定性估计）**：设 $u \in C^2(\overline{\Omega})$ 满足（4.16），其中 $c \ge 0$、$f \in L^2(\Omega)$（$\Omega$ 无界时附加 $u, \nabla u \in L^2(\Omega)$ 且无穷远边界项为零）。
1. 若 $\Omega$ **有界**，则存在仅依赖 $\Omega$ 直径的常数 $C > 0$，使 $\displaystyle\int_\Omega |u|^2\,dx + \int_\Omega |\nabla u|^2\,dx \le C\int_\Omega f^2\,dx$；
2. 若 **$c(x) \ge c_0 > 0$**，则对**任意区域 $\Omega$（不必有界）**，有 $\displaystyle\int_\Omega |\nabla u|^2\,dx + \frac{c_0}{2}\int_\Omega |u|^2\,dx \le \frac{1}{2c_0}\int_\Omega f^2\,dx$。

**证明**：方程两边乘 $u$ 积分并套格林第一公式（$u|_{\partial\Omega} = 0$ 消去边界项），再对右端用带参数 Cauchy–Young 不等式：
$$\int_\Omega |\nabla u|^2\,dx + \int_\Omega c(x)|u|^2\,dx = \int_\Omega fu\,dx \le \frac{1}{2\varepsilon}\int_\Omega f^2\,dx + \frac{\varepsilon}{2}\int_\Omega |u|^2\,dx.$$
1. **有界域（$c \ge 0$）**：丢去非负项 $\int c u^2$，用（4.17）（记 $K = L^2$）得 $\int |\nabla u|^2 \le \frac{1}{2\varepsilon}\int f^2 + \frac{\varepsilon K}{2}\int |\nabla u|^2$；取 $\varepsilon = \frac{1}{K}$ 移项得 $\int |\nabla u|^2 \le K\int f^2$，再套一次（4.17）即得结论（取 $C = K(K + 1)$）。
2. **$c \ge c_0 > 0$**：左端直接有 $c_0\int |u|^2$，取 $\varepsilon = c_0$ 将 $\frac{c_0}{2}\int |u|^2$ 移到左端即证。$\square$

---

# 4.5 $L^\infty$ 稳定性（比较原理与屏障函数）

本节固定有界开集 $\Omega \subset \mathbb{R}^d$ 与算子 $Lu := -\Delta u + c(x)u$（$c \in C(\Omega),\ c \ge 0$）。

**引理 4.18（比较原理）**：设 $u, v \in C^2(\Omega) \cap C(\overline{\Omega})$ 满足 $Lu \le Lv$ 于 $\Omega$ 且 $u \le v$ 于 $\partial\Omega$，则 $u \le v$ 于 $\overline{\Omega}$。

**证明**：对 $w := u - v$（满足 $Lw \le 0$ 于 $\Omega$ 且 $w^+|_{\partial\Omega} = 0$）直接应用命题 4.10 / 引理 4.19 即得 $\max_{\overline{\Omega}} w \le 0$。$\square$

**定理 4.17（$L^\infty$ 稳定性估计）**：设 $u \in C^2(\Omega) \cap C(\overline{\Omega})$ 满足 $-\Delta u + c(x)u = f$ 于 $\Omega$、$u = g$ 于 $\partial\Omega$（$c \ge 0$，$f$ 有界），则存在仅依赖 $\Omega$ 直径的常数 $C > 0$，使
$$\max_{\overline{\Omega}} |u| \le C\left(\sup_\Omega |f| + \max_{\partial\Omega} |g|\right).$$

**证明**：记 $G := \max_{\partial\Omega} |g|$，$F := \sup_\Omega |f|$。平移后设 $\Omega \subset [-L, L] \times \mathbb{R}^{d-1}$，构造二次屏障函数
$$w(x) := G + \frac{F}{2}(L^2 - x_1^2).$$
在 $\overline{\Omega}$ 上有 $L^2 - x_1^2 \ge 0$，故 $w \ge G \ge 0$（特别地在 $\partial\Omega$ 上 $w \ge \pm g$）；在 $\Omega$ 内有 $-\Delta w = F$，结合 $c \ge 0$ 得 $Lw = F + cw \ge F \ge \pm f$。分别对 $\pm u$ 与 $w$ 应用比较原理（引理 4.18），得
$$\max_{\overline{\Omega}} |u| \le \max_{\overline{\Omega}} w \le G + \frac{L^2}{2}F \le \max\!\left(1, \frac{L^2}{2}\right)\left(\sup_\Omega |f| + \max_{\partial\Omega} |g|\right). \qquad \square$$

*(注：若算子加入一阶项 $Lu = -\Delta u + b(x)\cdot\nabla u + c(x)u$，二次屏障的一阶导项可能破坏 $Lw \ge F$，此时需改用指数屏障 $w(x) = G + F(M - \lambda e^{\mu x_1})$，取足够大的 $\mu$ 使 $\mu^2 - \|b\|_{L^\infty}\mu > 0$ 再配 $\lambda, M$；对无一阶项情形取 $\mu = 1,\ \lambda = e^L,\ M = e^{2L}$ 也能给出常数 $e^{2L}$，但上述二次屏障常数 $\frac{L^2}{2}$ 更紧且计算更直接。)*
