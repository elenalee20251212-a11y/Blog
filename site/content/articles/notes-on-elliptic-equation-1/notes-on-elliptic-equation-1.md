---
title: notes-on-elliptic-equation-1
date: 2026-12-26
category: miscellaneous/inbox/unclassified
---
# 偏微分方程讲义（4.1–4.5）：拉普拉斯方程与泊松方程

> **预设读者基础**：对多元微积分（链式法则、分部积分、散度定理、极坐标/球坐标积分）、常微分方程基础以及实分析基础（$L^1/L^2/L^\infty$ 范数、一致收敛、控制收敛定理）有一定了解；可能接触过傅里叶变换、热方程或复分析中的调和函数（不知道也不影响阅读，文中用到时会给出完整性质并自洽处理）；尚未系统学过拉普拉斯方程的基本解、格林函数、平均值理论、调和函数正则性以及能量法/最大值原理稳定性估计。
>
> **结构说明**：本文的主体即按 4.1–4.5 展开的四章核心讲义，本身完全自洽并完整覆盖原课程讲义的全部命题、引理、定理、注记与物理例子（技术细节以 Evans《Partial Differential Equations》(2nd Ed.) 为基准，已修正原讲义中的多处符号错误、定理方向颠倒与论证缺口）；文末附有简明的“附录：可供查阅的技术验算细节”，收录不必要打断主线阅读的精细估算与展开验算。

---

## 预备工具（常用前置与几何直观）

全文固定空间维数 $d \ge 1$，记开球 $B_r(x) := \{y \in \mathbb{R}^d : |y - x| < r\}$，记 $\alpha_d := |B_1(0)| = \frac{\pi^{d/2}}{\Gamma(d/2+1)}$ 为 $\mathbb{R}^d$ 中单位球体积（前几个例子是 $\alpha_1 = 2,\ \alpha_2 = \pi,\ \alpha_3 = \frac{4}{3}\pi$），则半径为 $r$ 的球体积与球面积分别为
$$|B_r(x)| = \alpha_d r^d, \qquad |\partial B_r(x)| = \frac{d}{dr}(\alpha_d r^d) = d\alpha_d r^{d-1}$$
（球面积恰好是球体积对半径的导数：半径增加 $dr$ 时，球体多出一层厚度为 $dr$ 的球壳，其体积为 $|\partial B_r|\,dr$）。

### 1. 散度定理（Gauss–Green 定理）

设 $\Omega \subset \mathbb{R}^d$ 为有界 $C^1$ 区域（或分段 $C^1$ 区域），$\nu$ 为 $\partial\Omega$ 上的向外单位法向量，$F \in C^1(\overline{\Omega}; \mathbb{R}^d)$，则
$$\int_\Omega \operatorname{div} F\,dx = \int_{\partial\Omega} F\cdot\nu\,dS.$$

*几何直观*：把向量场 $F = (F_1, \dots, F_d)$ 看作空间中的流速场。右端 $\int_{\partial\Omega} F\cdot\nu\,dS$ 计算的是单位时间流出边界 $\partial\Omega$ 的总体积；内部一个体积微元 $dx_1\cdots dx_d$ 在无穷小时间 $dt$ 内，沿 $x_1$ 方向两侧的速度差为 $\partial_{x_1} F_1\,dx_1$，引起的体积变化为 $(\partial_{x_1} F_1\,dx_1)\,dx_2\cdots dx_d\,dt$，除以 $dt$ 得该方向对体积变化率的贡献为 $\partial_{x_1} F_1\,dx_1\cdots dx_d$，各方向相加即体积膨胀率 $\operatorname{div} F$。相邻微元公共面上的流入与流出互相抵消，故全区域体积膨胀率积分等于流出边界的总体积通量。

### 2. 格林第一公式（散度乘积法则的积分）

对 $u \in C^1(\overline{\Omega}),\ v \in C^2(\overline{\Omega})$，对向量场 $F = u\nabla v$ 应用散度乘积法则 $\operatorname{div}(u\nabla v) = \nabla u\cdot\nabla v + u\Delta v$ 并套散度定理，得
$$\int_{\partial\Omega} u\frac{\partial v}{\partial\nu}\,dS = \int_\Omega \nabla u\cdot\nabla v\,dx + \int_\Omega u\Delta v\,dx,$$
移项常写作分部积分形式：
$$\int_\Omega (-\Delta v)u\,dx = \int_\Omega \nabla u\cdot\nabla v\,dx - \int_{\partial\Omega} u\frac{\partial v}{\partial\nu}\,dS,$$
其中 $\frac{\partial v}{\partial\nu} := \nabla v\cdot\nu$ 为外法向导数。

两个高频特例：
- 取 $u \equiv 1$：$\displaystyle\int_\Omega (-\Delta v)\,dx = -\int_{\partial\Omega}\frac{\partial v}{\partial\nu}\,dS$（内部源项总和等于边界负通量）；
- 取 $u = v$ 且 $v|_{\partial\Omega} = 0$：$\displaystyle\int_\Omega (-\Delta v)v\,dx = \int_\Omega |\nabla v|^2\,dx \ge 0$（直接说明零边值下的 $-\Delta$ 是正算子）。

*几何直观（建立在已知散度定理直观之上，分三层看清）*：
1. **微观层**：把 $u\nabla v$ 看作速度场 $\nabla v$ 乘以逐点变化的标量权重 $u$（用流场 $\nabla v$ 输运权重 $u$）。$\operatorname{div}(u\nabla v) = \nabla u\cdot\nabla v + u\Delta v$ 把总散度拆成两项：$u\Delta v$ 是流场 $\nabla v$ 自身的体积膨胀率 $\Delta v$ 乘以当前权重 $u$；而回忆 $\nabla u\cdot\mathbf{n}$ 是 $u$ 沿方向 $\mathbf{n}$ 的方向导数，所以 $\nabla u\cdot\nabla v$ 正是微元顺着速度场 $\nabla v$ 移动时所读到的权重变化率——严格地说，若质点沿 $\nabla v$ 的流线 $\varphi_t(x)$ 运动（满足 $\varphi_0(x) = x,\ \left.\frac{d}{dt}\right|_{t=0}\varphi_t(x) = \nabla v(x)$），由链式法则有 $\left.\frac{d}{dt}\right|_{t=0} u(\varphi_t(x)) = \nabla u(x)\cdot\nabla v(x)$。
2. **宏观直观层**：将上式在 $\Omega$ 上积分，左边由散度定理是单位时间穿过边界 $\partial\Omega$ 的总权重通量；右边除内部流场膨胀“挤出去”的权重 $\int_\Omega u\Delta v\,dx$ 外，还有 $\int_\Omega \nabla u\cdot\nabla v\,dx$ 这一部分——对应从流入点开始沿着流速方向一直走到流出点的路径上，即便流速本身没有膨胀，由于出口与入口处权重 $u$ 不同，每一小段上“出口权重减入口权重”乘以通量/流速累加起来的净权重通量。
3. **严格化表述**：把上述宏观图景严格写出来，就是从两种视角计算随流 $\varphi_t$ 移动的区域总权重 $M(t) := \int_{\varphi_t(\Omega)} u(y)\,dy$ 在 $t = 0$ 处的导数 $M'(0)$。站在边界看，内部重叠部分抵消，净增量只来自边界薄壳，给出 $M'(0) = \int_{\partial\Omega} u(\nabla v\cdot\nu)\,dS$；作变量代换 $y = \varphi_t(x)$ 拉回固定域得 $M(t) = \int_\Omega u(\varphi_t(x))\det(D\varphi_t(x))\,dx$，因 $\left.\frac{d}{dt}\right|_{t=0}\det(D\varphi_t(x)) = \operatorname{tr}(\operatorname{Hess} v(x)) = \Delta v(x)$，对乘积求导立得
   $$M'(0) = \underbrace{\int_\Omega \bigl(\nabla u(x)\cdot\nabla v(x)\bigr)\,dx}_{\text{微元沿流线挪动，踩到了不同的 } u} \;+\; \underbrace{\int_\Omega u(x)\,\Delta v(x)\,dx}_{\text{微元自身胀缩，覆盖体积变了}}.$$
   两种视角算出的 $M'(0)$ 相等，即得格林第一公式。

### 3. 格林第二公式

对 $u, v \in C^2(\overline{\Omega})$，将格林第一公式中的 $u, v$ 互换后相减（对称交叉项 $\int_\Omega \nabla u\cdot\nabla v\,dx$ 消去），得
$$\int_\Omega (u\Delta v - v\Delta u)\,dx = \int_{\partial\Omega}\left(u\frac{\partial v}{\partial\nu} - v\frac{\partial u}{\partial\nu}\right)dS,$$
等价写作 $\int_\Omega \bigl(v(-\Delta u) - u(-\Delta v)\bigr)\,dx = \int_{\partial\Omega}\left(u\frac{\partial v}{\partial\nu} - v\frac{\partial u}{\partial\nu}\right)dS$。特别地，当 $u, v$ 在 $\partial\Omega$ 上为零时，边界项消失，说明零边值下的 $-\Delta$ 是对称算子（这直接用于把 $\Delta$ 从一个函数搬到另一个函数上，以及证明格林函数对称性）。

### 4. 球坐标（余面积）积分公式

对球上可积函数 $f$，把实心球按半径切分成同心球面：
$$\int_{B_r(x)} f(y)\,dy = \int_0^r \left(\int_{\partial B_s(x)} f\,dS\right)ds.$$

### 5. 卷积与带参数 Cauchy–Young 不等式

两函数在 $\mathbb{R}^d$ 上的卷积定义为 $(f * g)(x) := \int_{\mathbb{R}^d} f(x-y)g(y)\,dy = \int_{\mathbb{R}^d} f(y)g(x-y)\,dy$（作代换 $z = x - y$ 即得后一等号）。

对任意实数 $a, b$ 与参数 $\varepsilon > 0$，由 $\bigl(\varepsilon^{-1/2}|a| - \varepsilon^{1/2}|b|\bigr)^2 \ge 0$ 展开即得 $|ab| \le \frac{1}{2\varepsilon}a^2 + \frac{\varepsilon}{2}b^2$。

### 6. 傅里叶变换的基本性质（§4.1 启发推导所需黑盒）

采用约定 $\widehat{f}(\xi) := \int_{\mathbb{R}^d} f(x)e^{-2\pi i x\cdot\xi}\,dx$，逆变换 $g^\vee(x) = \int_{\mathbb{R}^d} g(\xi)e^{2\pi i x\cdot\xi}\,d\xi$。它满足四条标准性质：
- 微分变乘法：$\widehat{\partial_{x_j} f}(\xi) = 2\pi i \xi_j \widehat{f}(\xi)$，从而 $\widehat{-\Delta f}(\xi) = 4\pi^2|\xi|^2\widehat{f}(\xi)$；
- Dirac 分布的像：$\widehat{\delta_0}(\xi) = 1$；
- 旋转相容：对正交矩阵 $O \in O(d)$，$(f\circ O)^\wedge(\xi) = \widehat{f}(O\xi)$（逆变换同理）；
- 缩放相容：对 $\lambda > 0$，若 $f_\lambda(x) = f(\lambda x)$，则 $\widehat{f_\lambda}(\xi) = \lambda^{-d}\widehat{f}(\lambda^{-1}\xi)$。

---

## 引言：拉普拉斯方程与泊松方程的数学直觉与物理背景

本讲义研究最基本的椭圆型偏微分方程——**拉普拉斯方程（Laplace equation）**与**泊松方程（Poisson equation）**：
$$\Delta u = 0, \qquad -\Delta u = f$$
（其中 $\Delta u := \sum_{i=1}^d \partial_{x_i}^2 u = \operatorname{tr}(\operatorname{Hess} u)$）。

**数学直觉（$\Delta u$ 衡量“周围平均减去中心值”）**：对 $u \in C^2$，在点 $x$ 处作二阶泰勒展开 $u(x+h) = u(x) + \nabla u(x)\cdot h + \frac{1}{2}\sum_{i,j}\partial_{x_i x_j}u(x)\,h_i h_j + o(|h|^2)$，并在半径为 $r$ 的球面 $\partial B_r(x)$ 上取平均。由球面对称性，一次项 $h_i$ 与交叉项 $h_i h_j$（$i \ne j$）的球面平均均为 $0$，而每个 $h_i^2$ 的球面平均都相等且之和为 $r^2$，故各为 $\frac{r^2}{d}$。于是
$$\frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS - u(x) = \frac{r^2}{2d}\Delta u(x) + o(r^2).$$
因此，$-\Delta u(x) = f(x) > 0$ 表示中心值高于周围平均（源项为正处局部隆起，与格林第一公式中 $-\Delta$ 为正算子的负号约定一致）；$\Delta u = 0$ 在微观上意味着中心值恰好等于周围平均（直接预告 §4.3 的平均值性质）。

**物理辅助解释**：物理上，拉普拉斯方程和泊松方程刻画处于平衡态的扩散量或势场。把 $u$ 分别看作稳态温度、化学物质浓度或静电势时，负梯度 $-\nabla u$（至多差一个正的传导/扩散系数，表示从高处流向低处）依次对应热流密度（Fourier 定律）、扩散通量（Fick 定律）或电场强度（$\vec{E} = -\nabla u$）；对它取散度得到的 $-\Delta u = \operatorname{div}(-\nabla u)$ 则是单位体积的净流出率，按守恒律依次对应内部的热源密度、化学物质生成/消耗源汇率或电荷密度（$\rho/\varepsilon_0$）。区域内无源时即归结为平衡方程 $\Delta u = 0$。

---

# 4.1 全空间显式求解——对称性、点源叠加与基本解

**问题**：给定全空间 $\mathbb{R}^d$ 上的源项 $f$（先假设 $f \in C_c^2(\mathbb{R}^d)$），如何显式求出泊松方程 $-\Delta u = f$ 的解？

## 1. 拉普拉斯算子的三大结构性质

- **线性性**：$-\Delta(\alpha u + \beta v) = \alpha(-\Delta u) + \beta(-\Delta v)$；
- **平移不变性**：因 $\Delta$ 是常系数微分算子，若 $-\Delta u(x) = f(x)$，则对任意常向量 $y \in \mathbb{R}^d$，$u_y(x) := u(x - y)$ 满足 $-\Delta_x u_y(x) = f(x - y)$；
- **旋转不变性**：对任意正交矩阵 $O \in O(d)$（$O^T O = I$），令 $v(x) := u(Ox)$。由链式法则 $\operatorname{Hess} v(x) = O^T(\operatorname{Hess} u)(Ox)O$，迹在正交相似下不变，故 $\Delta v(x) = (\Delta u)(Ox)$。

## 2. 什么叫基本解？为什么一般源项的解恰好是卷积 $\Phi * f$？

类比有限维线性代数：解线性方程 $Lu = f$ 时，只需先求每个标准基 $e_j$ 对应的解 $Lu_j = e_j$，把任意右端项分解为 $f = \sum_j f_j e_j$，由线性性立刻得到解 $u = \sum_j f_j u_j$。

在连续空间 $\mathbb{R}^d$ 中，“集中在点 $y$ 处的标准基”是 **Dirac $\delta$ 分布** $\delta_y(x) = \delta(x-y)$（满足筛选性质 $\int_{\mathbb{R}^d}\varphi(y)\delta(x-y)\,dy = \varphi(x)$）。于是任意源项 $f$ 形式上可拆成各点 $y$ 处、强度为 $f(y)\,dy$ 的点源的连续叠加：
$$f(x) = \int_{\mathbb{R}^d} f(y)\,\delta(x-y)\,dy.$$

于是只需先解原点处的单个单位点源方程，其解称为拉普拉斯算子的**基本解（fundamental solution）** $\Phi(x)$，形式上满足
$$-\Delta\Phi = \delta_0 \quad (\text{于 }\mathbb{R}^d).$$
其严格数学含义是：$\Phi$ 在 $\mathbb{R}^d \setminus \{0\}$ 上光滑调和（$\Delta\Phi = 0$），且围绕原点的任意球面上的负外法向通量恒为 $1$，即 $-\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial\nu}\,dS = 1$（由格林第一公式 $u \equiv 1$ 特例，形式上有 $1 = \int_{B_r(0)}\delta_0 = \int_{B_r(0)}(-\Delta\Phi) = -\int_{\partial B_r(0)}\frac{\partial\Phi}{\partial\nu}\,dS$）。

一旦求出 $\Phi(x)$：由平移不变性，点 $y$ 处单位点源 $\delta(x-y)$ 的响应自动是 $\Phi(x-y)$；由线性叠加，把 $f(x) = \int_{\mathbb{R}^d} f(y)\delta(x-y)\,dy$ 中的 $\delta(x-y)$ 逐个换成 $\Phi(x-y)$，直接得到候选解
$$u(x) = \int_{\mathbb{R}^d} \Phi(x-y)f(y)\,dy = (\Phi * f)(x).$$
这就是为什么卷积 $\Phi * f$ 本质上就是“用点源响应做线性叠加”。

## 3. 显式求出基本解 $\Phi$（两条路线）

### 路线 A：球对称 ODE（全维数 $d \ge 1$ 统一适用）

点源 $\delta_0$ 绕原点旋转不变，结合 $\Delta$ 的旋转不变性，自然寻找径向解 $\Phi(x) = v(r)$（$r = |x| > 0$）。由链式法则直接求二阶偏导，即得**引理 4.2（径向函数的拉普拉斯算子）**：
$$\partial_{x_i} v = v'(r)\frac{x_i}{r}, \qquad \partial_{x_i}^2 v = v''(r)\frac{x_i^2}{r^2} + v'(r)\left(\frac{1}{r} - \frac{x_i^2}{r^3}\right) \implies \Delta v = v''(r) + \frac{d-1}{r}v'(r).$$
令 $\Delta v = 0$，两边乘 $r^{d-1}$ 化为 $(r^{d-1}v'(r))' = 0$，一次积分得 $v'(r) = a r^{1-d}$。由通量归一化条件 $-\int_{\partial B_r(0)} v'(r)\,dS = -a r^{1-d}\cdot d\alpha_d r^{d-1} = 1$（$d = 1$ 时 $\alpha_1 = 2$，$\partial B_r(0) = \{-r, r\}$ 上两处外法向导数之和为 $2a$），确定 $a = -\frac{1}{d\alpha_d}$。

*为何基本解恰好在 $d = 2$ 分叉*：单位点源的总通量 $-1$ 必须均匀分摊到半径 $r$ 的球面积 $d\alpha_d r^{d-1}$ 上，迫使径向斜率统一为 $v'(r) = -\frac{1}{d\alpha_d}r^{1-d}$。积分回去时，$d \ne 2$ 统一得 $\frac{a}{2-d}r^{2-d}$（$d=1$ 线性发散，$d\ge 3$ 幂次衰减至 $0$），唯独 $d = 2$ 时 $r^{1-d} = r^{-1}$，积分恰好给出 $\log r$。舍去无影响的加性常数，即得全部维数的基本解：
$$\Phi(x) = \begin{cases} -\dfrac{1}{2}|x|, & d = 1, \\[4pt] -\dfrac{1}{2\pi}\log|x|, & d = 2, \\[4pt] \dfrac{1}{d(d-2)\alpha_d}|x|^{2-d}, & d \ge 3, \end{cases} \qquad (x \ne 0),$$
且所有维数下具有**统一梯度公式**：
$$\nabla\Phi(x) = -\frac{1}{d\alpha_d}\frac{x}{|x|^d} \qquad (x \ne 0).$$

### 路线 B：傅里叶变换法（$d \ge 3$ 的启发）

套用预备工具 6 的前两条性质，对 $-\Delta\Phi = \delta_0$ 取傅里叶变换得 $4\pi^2|\xi|^2\widehat{\Phi}(\xi) = 1$，故形式上
$$\Phi(x) = \left(\frac{1}{4\pi^2|\xi|^2}\right)^\vee = \int_{\mathbb{R}^d}\frac{e^{2\pi i x\cdot\xi}}{4\pi^2|\xi|^2}\,d\xi.$$
球坐标下原点附近 $|\xi|^{-2}\cdot |\xi|^{d-1}d|\xi| = |\xi|^{d-3}d|\xi|$，故此积分仅在 $d \ge 3$ 时在原点局部可积。由旋转与缩放相容性（作代换 $\eta = O^T\xi$ 与 $\eta = \lambda\xi$）：
$$\Phi(Ox) = \Phi(x), \qquad \Phi(\lambda x) = \int_{\mathbb{R}^d}\frac{e^{2\pi i x\cdot(\lambda\xi)}}{4\pi^2|\xi|^2}\,d\xi = \lambda^{2-d}\int_{\mathbb{R}^d}\frac{e^{2\pi i x\cdot\eta}}{4\pi^2|\eta|^2}\,d\eta = \lambda^{2-d}\Phi(x),$$
直接锁定 $\Phi(x) = c_d|x|^{2-d}$，再用通量归一化定出 $c_d = \frac{1}{d(d-2)\alpha_d}$。

## 4. 严格验证 $-\Delta(\Phi * f) = f$（定理 4.1 与注 4.1）

**定理 4.1**：设 $f \in C_c^2(\mathbb{R}^d)$（任意维数 $d \ge 1$），令 $u(x) := (\Phi * f)(x) = \int_{\mathbb{R}^d}\Phi(y)f(x-y)\,dy$（$d \ge 3$ 时即 $u(x) = \frac{1}{d(d-2)\alpha_d}\int_{\mathbb{R}^d}\frac{f(y)}{|x-y|^{d-2}}\,dy$）。则 $u \in C^2(\mathbb{R}^d)$ 且满足 $-\Delta u = f$。

**为什么不能直接把 $\Delta_x$ 移到积分号里的 $\Phi(x-y)$ 处？** 看奇点 $z = 0$ 附近的局部可积性（球坐标体积元 $d\alpha_d r^{d-1}\,dr$）：$\Phi$ 与一阶导数 $\nabla\Phi$ 在原点都是局部可积的（$\int_{B_R}|\nabla\Phi(z)|\,dz = \int_0^R \frac{1}{d\alpha_d}r^{1-d}\cdot d\alpha_d r^{d-1}\,dr = R < \infty$）；但二阶导数 $|D^2\Phi(z)| \sim |z|^{-d}$，乘上体积元得 $r^{-1}\,dr$，在 $0$ 处对数发散、不可积。因此绝不能直接对积分号里的 $\Phi(x-y)$ 求二阶导（不仅积分发散无意义，强行套用 $x \ne y$ 时 $\Delta_x\Phi(x-y) = 0$ 还会错误算出 $0$）。

**证明（标准两步）**：

**第一步：换元把导数全部落在光滑的 $f$ 上。** 写成 $u(x) = \int_{\mathbb{R}^d} \Phi(y)f(x-y)\,dy$。因为 $f \in C_c^2$，当 $|h| \le 1$ 时差商 $\frac{f(x+he_i-y)-f(x-y)}{h}$ 的支集落在统一有界球 $B_R(0)$ 内且模长被 $\|Df\|_{L^\infty}$ 控制，从而被可积函数 $\|Df\|_{L^\infty}|\Phi|\mathbf{1}_{B_R} \in L^1$ 一致控制（二阶导数同理），由控制收敛定理可将一、二阶导数合法地全部落在 $f$ 上，既证得 $u \in C^2(\mathbb{R}^d)$，又得
$$\Delta u(x) = \int_{\mathbb{R}^d} \Phi(y)\Delta_x f(x-y)\,dy = \int_{\mathbb{R}^d} \Phi(y)\Delta_y f(x-y)\,dy.$$

**第二步：挖球隔离奇点，再用格林第二公式把 $\Delta_y$ 搬回 $\Phi$ 上。** 取足够大的 $R$ 使 $y \mapsto f(x-y)$ 在 $\partial B_R(0)$ 附近为零，将积分拆为小球内 $B_\varepsilon(0)$ 与球外挖洞区域 $V_\varepsilon := B_R(0)\setminus\overline{B_\varepsilon(0)}$ 两部分：
- 球内积分消失：$\left|\int_{B_\varepsilon(0)}\Phi(y)\Delta_y f(x-y)\,dy\right| \le \|\Delta f\|_{L^\infty}\int_{B_\varepsilon(0)}|\Phi(y)|\,dy$。由于 $\Phi \in L^1_{\mathrm{loc}}$，对 $\varepsilon < 1$ 有 $|\Phi|\mathbf{1}_{B_\varepsilon(0)} \le |\Phi|\mathbf{1}_{B_1(0)} \in L^1$ 且几乎处处趋于 $0$，由控制收敛定理得 $\int_{B_\varepsilon(0)}|\Phi(y)|\,dy \to 0$。
- 球外积分用格林第二公式：$V_\varepsilon$ 的边界由外球面 $\partial B_R(0)$（其上 $f(x-y) = 0$）和内球面 $\partial B_\varepsilon(0)$ 拼成。因为 $\Delta\Phi = 0$ 于 $V_\varepsilon$，体积分彻底消去，只剩内球面 $\partial B_\varepsilon(0)$ 上的两项：
  $$\int_{V_\varepsilon}\Phi(y)\Delta_y f(x-y)\,dy = \int_{\partial B_\varepsilon(0)} \Phi(y)\frac{\partial_y f(x-y)}{\partial\nu}\,dS(y) - \int_{\partial B_\varepsilon(0)} f(x-y)\frac{\partial\Phi}{\partial\nu}(y)\,dS(y).$$
  **需要注意**：$V_\varepsilon$ 沿内球面 $\partial B_\varepsilon(0)$ 的外法向 $\nu$ 指向小球内部，即 $\nu(y) = -y/\varepsilon$。第一项中，球面积 $d\alpha_d\varepsilon^{d-1}$ 乘以 $|\Phi|$ 在 $d = 1$ 或 $d \ge 3$ 时为 $O(\varepsilon)$、在 $d = 2$ 时为 $O(\varepsilon|\log\varepsilon|)$，故趋于 $0$（详算见附录 A）；第二项中，因为 $\Phi$ 径向对称，法向导数 $\frac{\partial\Phi}{\partial\nu}$ 在球面 $\partial B_\varepsilon(0)$ 上必为常数，且由基本解的单位通量条件（指向球内恰与球外法向相反）有 $\int_{\partial B_\varepsilon(0)}\frac{\partial\Phi}{\partial\nu}\,dS = +1$，因此 $\frac{\partial\Phi}{\partial\nu}$ 必恒等于球面积的倒数 $\frac{1}{|\partial B_\varepsilon(0)|}$，使第二项正好是负的球面平均 $-\frac{1}{|\partial B_\varepsilon(0)|}\int_{\partial B_\varepsilon(0)} f(x-y)\,dS(y) \to -f(x)$。合并即得 $-\Delta u = f$。$\square$

**注 4.1**：上述证明在 $\Delta\Phi = 0$（$x \ne 0$）之外，只用到了三条对全部维数 $d \ge 1$ 均成立的性质：$\int_{\partial B_r(0)}\frac{\partial\Phi}{\partial n}\,dS = -1$（$n = y/r$ 为球外法向），$\int_{B_r(0)}|\Phi|\,dy \to 0$，$\int_{\partial B_r(0)}|\Phi|\,dS \to 0$（$r \to 0^+$）。

## 5. 物理例子：三维静电场与库仑定律

当 $d = 3$ 时 $\Phi(x) = \frac{1}{4\pi|x|}$。静电场麦克斯韦方程 $\nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0},\ \nabla\times\vec{E} = 0$ 表明存在标量电势 $\varphi$ 使 $\vec{E} = -\nabla\varphi$（若按相反符号取 $\vec{E} = +\nabla\widetilde{\Phi}$，则 $\Delta\widetilde{\Phi} = \frac{\rho}{\varepsilon_0}$），代入得泊松方程 $-\Delta\varphi = \frac{\rho}{\varepsilon_0}$。对原点处电荷量为 $q$ 的点电荷 $\rho(x) = q\delta_0(x)$，电势即三维基本解的倍数 $\varphi(x) = \frac{q}{4\pi\varepsilon_0|x|}$（相应 $\widetilde{\Phi}(x) = -\frac{q}{4\pi\varepsilon_0|x|}$），取梯度立得库仑定律 $\vec{E}(x) = \frac{q}{4\pi\varepsilon_0|x|^2}\frac{x}{|x|}$——平方反比律实质上是三维空间中 $|\nabla\Phi(x)| \propto |x|^{-2}$ 的几何结果。

---

# 4.2 有界区域与特殊区域——格林函数、校正机制与反射法

**问题**：现在把全空间换成区域 $\Omega$（设 $d \ge 2$），要求解 Dirichlet 边值问题
$$-\Delta u = f \quad (\text{于 }\Omega), \qquad u = g \quad (\text{于 }\partial\Omega).$$
怎样把内点值 $u(x)$ 完全用已知数据 $(f, g)$ 表示出来？又怎样在半空间和球上把解显式算出来？

## 1. 格林函数的自然引入与唯一定义

假设 $u \in C^2(\overline{\Omega})$ 是上述 Dirichlet 问题的解，固定内点 $x \in \Omega$。回想 §4.1 的做法：为了把 $u$ 写成已知源项 $f = -\Delta u$ 的积分，我们把 $u$ 和某个核函数 $G(x, y)$（视作 $y$ 的函数）放进格林第二公式，把 $\Delta_y$ 从 $G$ 搬到 $u$ 上：
$$\int_\Omega u(y)(-\Delta_y G(x, y))\,dy = \int_\Omega G(x, y)\underbrace{(-\Delta u(y))}_{= f(y)}\,dy + \int_{\partial\Omega}\left(G(x, y)\underbrace{\frac{\partial u}{\partial\nu}(y)}_{\text{未知！}} - \underbrace{u(y)}_{= g(y)}\frac{\partial G}{\partial\nu_y}(x, y)\right)dS(y).$$
对照等式两边一目了然：为了让左边恰好“抠出”内点值 $u(x)$、同时让右边未知的边界法向导数项 $G(x, y)\frac{\partial u}{\partial\nu}(y)$ 自动消失，核函数 $G(x, y)$ 需要恰好满足两条条件：
$$-\Delta_y G(x, y) = \delta_x(y) \quad (\text{于 }\Omega), \qquad G(x, y) = 0 \quad (\text{于 }\partial\Omega).$$

**定义（格林函数，全篇唯一定义）**：满足上述两条条件的函数 $G(x, y)$ 称为区域 $\Omega$ 的格林函数（Green's function）。其在经典意义下的严格表述为：函数 $\phi^x(y) := \Phi(y-x) - G(x,y)$ 可延拓为 $\Omega$ 内的调和函数（$\phi^x \in C^2(\Omega)\cap C(\overline{\Omega})$），且在 $\partial\Omega$ 上满足 $\phi^x(y) = \Phi(y-x)$。

一旦有了格林函数 $G$，上式立刻给出 Dirichlet 问题解的**格林表示公式**：
$$u(x) = \int_\Omega G(x, y)f(y)\,dy + \int_{\partial\Omega} K(x, y)g(y)\,dS(y),$$
其中核函数 $K(x, y) := -\frac{\partial G}{\partial\nu_y}(x, y)$ 称为区域 $\Omega$ 的**泊松核（Poisson kernel）**。

## 2. 格林函数的构造与格林表示公式的严格证明

**一般区域的构造方法（校正函数分解）**：基本解 $\Phi(y - x)$ 已经满足 $-\Delta_y\Phi(y-x) = \delta_x(y)$（已经具备在 $y = x$ 处所需的奇性），唯一不满足的是边界条件 $\Phi(y-x)|_{y\in\partial\Omega} \ne 0$。为了在不破坏内部 $-\Delta_y G = \delta_x$ 的前提下把边界值归零，只需找一个在 $\Omega$ 内调和（$\Delta_y\phi^x = 0$，不引入任何新奇点）、且在边界 $\partial\Omega$ 上恰与基本解相等（$\phi^x(y) = \Phi(y-x)$）的**校正函数（corrector function）** $\phi^x(y)$，再令 $G(x, y) = \Phi(y - x) - \phi^x(y)$。

**严格证明格林表示公式（不用形式 $\delta$ 函数）**：设 $\Omega$ 为有界 $C^1$ 区域且存在格林函数 $G(x, y) = \Phi(y - x) - \phi^x(y)$。下面先对**任意函数 $u \in C^2(\overline{\Omega})$** 与固定内点 $x \in \Omega$，分三步证明如何把内点值 $u(x)$ 用区域内部的 $-\Delta u$ 和边界 $\partial\Omega$ 上的值表达出来，再代入 Dirichlet 边值问题：

**第一步：先用基本解 $\Phi(y - x)$ 导出对一切 $u \in C^2(\overline{\Omega})$ 成立的一般表示式（此时边界含未知项 $\frac{\partial u}{\partial\nu}$）。**

因 $\Phi(y - x)$ 在 $y = x$ 处奇异，不能直接在整个 $\Omega$ 上套格林第二公式，必须先挖去半径 $\varepsilon$ 的小球，在挖洞区域 $V_\varepsilon := \Omega \setminus \overline{B_\varepsilon(x)}$ 上对 $u(y)$ 与 $\Phi(y - x)$ 套用格林第二公式。区域 $V_\varepsilon$ 的边界由外边界 $\partial\Omega$ 和内球面 $\partial B_\varepsilon(x)$ 两部分拼成，因此格林第二公式给出：
$$\int_{V_\varepsilon} \bigl(\Phi(y-x)(-\Delta u(y)) - u(y)(-\Delta_y\Phi(y-x))\bigr)\,dy = \int_{\partial\Omega}\left(u\frac{\partial\Phi}{\partial\nu_y} - \Phi\frac{\partial u}{\partial\nu}\right)dS + \int_{\partial B_\varepsilon(x)}\left(u\frac{\partial\Phi}{\partial\nu_y} - \Phi\frac{\partial u}{\partial\nu}\right)dS.$$
令 $\varepsilon \to 0^+$，逐项取极限：
- 左端体积分：在 $V_\varepsilon$ 上 $\Delta_y\Phi(y - x) = 0$，故只剩 $\int_{V_\varepsilon}\Phi(y - x)(-\Delta u(y))\,dy$；因为 $\Phi \in L^1_{\mathrm{loc}}$ 且 $|\Phi(y-x)\Delta u(y)|\mathbf{1}_{V_\varepsilon} \le \|\Delta u\|_{L^\infty}|\Phi(y-x)| \in L^1(\Omega)$，由控制收敛定理它收敛到 $\int_\Omega \Phi(y-x)(-\Delta u(y))\,dy$。
- 右端外边界 $\partial\Omega$ 上的积分：与 $\varepsilon$ 无关，原样保留。
- 右端内球面 $\partial B_\varepsilon(x)$ 上的积分：**需要注意**，挖去小球后区域 $V_\varepsilon$ 沿内球面 $\partial B_\varepsilon(x)$ 的外法向指向小球内部（与球外法向相反）。因为 $\Phi(y - x)$ 关于 $x$ 径向对称，其法向导数 $\frac{\partial\Phi}{\partial\nu_y}(y-x)$ 在球面 $\partial B_\varepsilon(x)$ 上为常数，再由基本解的单位通量条件 $\int_{\partial B_\varepsilon(x)}\frac{\partial\Phi}{\partial\nu_y}(y-x)\,dS = +1$，立知它必恒等于球面积的倒数 $\frac{1}{|\partial B_\varepsilon(x)|}$，故 $\int_{\partial B_\varepsilon(x)} u(y)\frac{\partial\Phi}{\partial\nu_y}(y-x)\,dS = \frac{1}{|\partial B_\varepsilon(x)|}\int_{\partial B_\varepsilon(x)} u(y)\,dS \to +u(x)$；另一项满足 $\left|\int_{\partial B_\varepsilon(x)}\Phi(y-x)\frac{\partial u}{\partial\nu}(y)\,dS\right| \le \|Du\|_{L^\infty}\int_{\partial B_\varepsilon(x)}|\Phi(y-x)|\,dS$，由于球面积 $d\alpha_d\varepsilon^{d-1}$ 乘以 $|\Phi|$ 为 $O(\varepsilon)$（$d = 2$ 时为 $O(\varepsilon|\log\varepsilon|)$），故该项趋于 $0$。

把极限后的外边界积分移到等式另一侧，即得对一切 $u \in C^2(\overline{\Omega})$ 成立的表示式：
$$u(x) = \int_\Omega \Phi(y-x)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(\Phi(y-x)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial\Phi}{\partial\nu_y}(y-x)\right)dS(y).$$

**第二步：对调和校正函数 $\phi^x(y)$ 写出对应的零恒等式。**

因 $\phi^x$ 在整个 $\Omega$ 内调和且无奇点，不需要挖去小球，直接对 $u(y)$ 与 $\phi^x(y)$ 在整个 $\Omega$ 上套格林第二公式（由 $\Delta_y\phi^x = 0$ 得 $\int_\Omega \phi^x(y)(-\Delta u(y))\,dy = \int_{\partial\Omega}(u\frac{\partial\phi^x}{\partial\nu_y} - \phi^x\frac{\partial u}{\partial\nu})\,dS$），移项即得：
$$0 = \int_\Omega \phi^x(y)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(\phi^x(y)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial\phi^x}{\partial\nu_y}(y)\right)dS(y).$$

**第三步：两式相减，把 $\Phi$ 统一换成 $G$ 并代入边值条件。**

用第一步的等式减去第二步的等式，全部三项里的 $\Phi(y - x)$ 同时替换为 $G(x, y) = \Phi(y - x) - \phi^x(y)$：
$$u(x) = \int_\Omega G(x,y)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(G(x,y)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial G}{\partial\nu_y}(x,y)\right)dS(y).$$
最后利用 $G|_{\partial\Omega} = 0$ 消去未知项 $G\frac{\partial u}{\partial\nu}$，再代入 $-\Delta u = f$ 与 $u|_{\partial\Omega} = g$，即严格证得格林表示公式。$\square$

## 3. 格林函数的对称性（定理 4.5）

**定理 4.5**：对任意 $x, y \in \Omega$ 且 $x \ne y$，有 $G(x, y) = G(y, x)$。

*直观原因*：由格林第二公式，零边值下的 $-\Delta$ 是对称算子，因此它的“逆算子核” $G(x, y)$ 自然对称（点 $x$ 处单位点源在 $y$ 处产生的响应等于点 $y$ 处单位点源在 $x$ 处产生的响应）。

*严格证明*：固定 $x \ne y \in \Omega$，令 $v(z) := G(x, z),\ w(z) := G(y, z)$。取充分小的 $\varepsilon > 0$ 使 $\overline{B_\varepsilon(x)}, \overline{B_\varepsilon(y)} \subset \Omega$ 不相交，在挖去两个小球的区域 $V_\varepsilon := \Omega \setminus (\overline{B_\varepsilon(x)} \cup \overline{B_\varepsilon(y)})$ 上对 $v, w$ 套格林第二公式。区域 $V_\varepsilon$ 的边界由外边界 $\partial\Omega$ 以及两个内球面 $\partial B_\varepsilon(x), \partial B_\varepsilon(y)$ 拼成；因域内 $\Delta v = \Delta w = 0$ 消去体积分、外边界上 $v = w = 0$ 消去外边界项，只剩两个内球面的积分：
$$\int_{\partial B_\varepsilon(x)}\left(w\frac{\partial v}{\partial\nu} - v\frac{\partial w}{\partial\nu}\right)dS(z) + \int_{\partial B_\varepsilon(y)}\left(w\frac{\partial v}{\partial\nu} - v\frac{\partial w}{\partial\nu}\right)dS(z) = 0.$$
需要注意，两个内球面上的外法向 $\nu$ 均指向各自小球内部。在 $\partial B_\varepsilon(x)$ 上 $w$ 光滑而 $v(z) = \Phi(z-x) - \phi^x(z)$（$\phi^x$ 在 $x$ 附近光滑），由 $\frac{\partial\Phi}{\partial\nu} = \frac{1}{|\partial B_\varepsilon(x)|}$ 与 $\int_{\partial B_\varepsilon(x)}|\Phi|\,dS \to 0$，第一项收敛到 $+w(x)$；同理第二项收敛到 $-v(y)$（详算见附录 B）。故 $w(x) - v(y) = 0$，即 $G(y, x) = G(x, y)$。$\square$

## 4. 在特殊区域上显式构造校正函数：反射法与反演法

对一般区域，求校正函数 $\phi^x$ 本身就要解拉普拉斯方程；但在几何对称的区域上，核心想法是**把奇点 $x \in \Omega$ 反射到区域外的镜像点 $\overline{x} \notin \overline{\Omega}$**——既然 $\overline{x}$ 在区域外，$y \mapsto \Phi(y - \overline{x})$ 在 $\Omega$ 内自动调和无奇点，只要调整缩放因子使它在边界 $\partial\Omega$ 上与 $\Phi(y - x)$ 相等即可。

### 情形 1：半空间 $\Omega = \mathbb{R}^d_+ = \{(x_1, \widetilde{x}) : x_1 > 0\}$

取镜像点 $\overline{x} = (-x_1, \widetilde{x}) \notin \overline{\mathbb{R}^d_+}$。对任意 $y \in \partial\mathbb{R}^d_+ = \{y_1 = 0\}$，天然有 $|y - x| = |y - \overline{x}|$，故直接取 $\phi^x(y) = \Phi(y - \overline{x})$、$G(x, y) = \Phi(y - x) - \Phi(y - \overline{x})$。在 $\{y_1 = 0\}$ 上外法向 $\nu = (-1, 0, \dots, 0)$，由统一梯度公式算得 $-\frac{\partial G}{\partial\nu_y} = \partial_{y_1} G|_{y_1=0}$，得到半空间泊松核与**半空间泊松公式**：
$$K(x, \widetilde{y}) = \frac{2x_1}{d\alpha_d}\frac{1}{\bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{d/2}} \qquad (x \in \mathbb{R}^d_+,\ \widetilde{y} \in \mathbb{R}^{d-1}),$$
$$u(x) = \int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})g(\widetilde{y})\,d\widetilde{y}.$$
（$d = 2$ 时即复分析中的半平面泊松核 $\frac{1}{\pi}\frac{x_1}{x_1^2 + (x_2 - y_2)^2}$。）

### 情形 2：球 $\Omega = B_R(0)$

对 $x \in B_R(0)\setminus\{0\}$，取球面反演点 $\overline{x} = \frac{R^2}{|x|^2}x \notin \overline{B_R(0)}$。

**引理 4.3（阿波罗尼斯球 / 圆）**：对 $|y| = R$ 与 $x \ne 0$，有 $\frac{|y - x|}{|y - \overline{x}|} = \frac{|x|}{R}$（$d = 2$ 时即阿波罗尼斯圆）。

*证明*：固定球心 $O$、球内点 $x$ 和球面上一点 $y$（若三点共线则显然成立），这三个点确定一个二维平面；而 $\bar{x}$ 就在射线 $Ox$ 上，也落在这个平面里。观察 $\triangle Oxy$ 和 $\triangle Oy\bar{x}$ . 它们在原点 $O$ 处共角：$\angle xOy = \angle yO\bar{x}$ , 而反演点的定义 $\vert{}Ox\vert{}\cdot \vert{}O\bar{x}\vert{} = R^2 = \vert{}Oy\vert{}^2$ 改写一下就是夹角两边的比例相等$$\frac{\vert{}Ox\vert{}}{\vert{}Oy\vert{}} = \frac{\vert{}Oy\vert{}}{\vert{}O\bar{x}\vert{}}$$因此直接有 $\triangle Oxy \sim \triangle Oy\bar{x}$（SAS 相似）。第三条边的比值立刻给出 $$\frac{\vert{}y-x\vert{}}{\vert{}y-\bar{x}\vert{}} = \frac{\vert{}Ox\vert{}}{\vert{}Oy\vert{}} = \frac{\vert{}x\vert{}}{R}$$ $\square$

于是取 $\phi^x(y) = \Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right)$（无论 $d = 2$ 还是 $d \ge 3$ 均在 $B_R(0)$ 内调和，$x = 0$ 时直接取常数 $\phi^0(y) = \Phi(R)$），得 $G(x, y) = \Phi(y - x) - \phi^x(y)$。在 $|y| = R$ 上外法向 $\nu = y/R$，代入统一梯度公式算得球泊松核与**球泊松公式**（具体求导展开见附录 B，对 $x = 0$ 亦吻合）：
$$K(x, y) = \frac{R^2 - |x|^2}{d\alpha_d R |x - y|^d} \qquad (x \in B_R(0),\ y \in \partial B_R(0)),$$
$$u(x) = \int_{\partial B_R(0)} K(x, y)g(y)\,dS(y).$$

## 5. 反向验证泊松公式：命题 4.4 与球泊松定理（注 4.2）

前面的格林表示推导只证明了必要性（“如果光滑解存在，它必由此公式给出”），并未证明公式反过来真的给出解；况且半空间无界，有界域格林公式不能直接套用。因此必须直接验证半空间泊松公式与球泊松公式确实是真解：

**命题 4.4（半空间）**：设 $g \in C_b(\mathbb{R}^{d-1})$，由半空间泊松公式定义的 $u$ 属于 $C^\infty(\mathbb{R}^d_+)\cap L^\infty(\mathbb{R}^d_+)$，满足 $\Delta u = 0$ 且对所有 $\widetilde{y}_0 \in \mathbb{R}^{d-1}$ 有 $\lim_{\mathbb{R}^d_+\ni x\to (0,\widetilde{y}_0)} u(x) = g(\widetilde{y}_0)$；并且 $u$ 是唯一有界解（去掉有界性则不唯一：$\widetilde{u}(x) = u(x) + k x_1$ 与 $u$ 同解同边值）。

**球泊松定理（原讲义注 4.2）**：设 $g \in C(\partial B_R(0))$，由球泊松公式定义的 $u \in C^\infty(B_R(0))\cap C(\overline{B_R(0)})$ 是球上拉普拉斯方程 Dirichlet 问题的唯一解。

*泊松核的直观角色*：因 $G(x, y)$ 在 $y = x$ 处趋于 $+\infty$、在边界 $\partial\Omega$ 上降为 $0$，走向边界必下降，故 $K(x, y) = -\frac{\partial G}{\partial\nu_y} > 0$；对常值边值 $g \equiv 1$ 显然解为 $u \equiv 1$，故必满足归一化 $\int_{\partial\Omega} K(x, y)\,dS(y) = 1$。因此 $u(x)$ 就是边界数据 $g$ 的加权平均（立即有 $\|u\|_{L^\infty} \le \|g\|_{L^\infty}$）；当 $x \to y_0 \in \partial\Omega$ 时权重全部集中到 $y_0$ 附近（逼近恒等元），从而恢复边值 $g(y_0)$。

*三步统一验证*（精细估计见附录 B）：
1. **内部光滑调和**：对固定边界点 $y$，$x \mapsto K(x, y)$ 在域内光滑调和（半空间上各阶导数有一致可积控制），在积分号下求导即得 $u \in C^\infty(\Omega)$ 且 $\Delta u = 0$；
2. **归一化 $\int_{\partial\Omega} K = 1$**：球上直接对 $u \equiv 1$ 应用格林表示公式即得。半空间上，取大半径 $R > 2|x|$，在有界半圆球 $U_R := B_R(0) \cap \mathbb{R}^d_+$ 上对 $u \equiv 1$ 与半空间格林函数 $G$ 做格林第二公式（挖去 $B_\varepsilon(x)$ 后令 $\varepsilon \to 0^+$）；由于 $\partial U_R$ 由底面盘 $D_R := \{y_1 = 0, |\widetilde{y}| \le R\}$（其上 $G = 0$）和半球面 $S_R^+ := \partial B_R(0)\cap\mathbb{R}^d_+$ 拼成，直接得 $1 = \int_{D_R} K(x, \widetilde{y})\,d\widetilde{y} - \int_{S_R^+}\frac{\partial G}{\partial\nu_y}\,dS$。在 $S_R^+$ 上对 $\nabla_y\Phi(y-z)$ 在 $x, \overline{x}$ 间用中值定理，由 $|D^2\Phi(w)| \le C|w|^{-d}$ 得 $|\nabla_y G(x, y)| \le C|x - \overline{x}|R^{-d}$，乘以半球面积 $O(R^{d-1})$ 得误差 $O(R^{-1}) \to 0$，令 $R \to \infty$ 即证；
3. **边界极限 $\lim_{x\to y_0} u(x) = g(y_0)$**：利用 $\int K = 1$ 写成 $u(x) - g(y_0) = \int_{\partial\Omega} K(x, y)(g(y) - g(y_0))\,dS(y)$，按 $|y - y_0| < \delta$ 与 $|y - y_0| \ge \delta$ 拆分——近处由 $g$ 连续控为 $\varepsilon$；远处当 $x$ 足够接近 $y_0$ 时分母 $|x-y|$ 有正下界，而泊松核分子（$x_1$ 或 $R^2 - |x|^2$）趋于 $0$，尾部积分消失。

*唯一性*：球上由 §4.3 定理 4.9 给出；半空间因区域无界，不能直接套有界域最大值原理，将在 §4.3 Liouville 定理之后用 Schwarz 奇反射补证。

---

# 4.3 不依赖显式解的内部结构——平均值性质导出调和函数的全部刚性

**问题**：一般区域上写不出格林函数；不靠任何显式公式，仅从 $\Delta u = 0$（$u \in C^2(\Omega)$）出发，能推出调和函数哪些本质性质？

## 1. 核心总开关：平均值性质及其逆命题（定理 4.6）

**定理 4.6**：设 $u \in C^2(\Omega)$。则 $u$ 在 $\Omega$ 中调和，当且仅当对任意满足 $\overline{B_r(x)} \subset \Omega$ 的球，有
$$u(x) = \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS = \frac{1}{|B_r(x)|}\int_{B_r(x)} u\,dy.$$

**证明**：引言的二阶泰勒展开已经给出了微观直观；为了把微观事实严格放大到任意有限球，固定 $x \in \Omega$，考察球面平均函数 $\phi(r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u(y)\,dS(y)$。作换元 $y = x + r\omega$ 拉回到固定的单位球面 $\partial B_1(0)$：
$$\phi(r) = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} u(x + r\omega)\,dS(\omega).$$
对 $r$ 求导，链式法则配出法向导数 $\nabla u(x+r\omega)\cdot\omega$，套一次散度定理（对 $\omega$ 求散度多出链式法则因子 $r$）：
$$\phi'(r) = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} \nabla u(x+r\omega)\cdot\omega\,dS(\omega) = \frac{r}{d\alpha_d}\int_{B_1(0)}\Delta u(x+r\omega)\,d\omega = \frac{r}{d|B_r(x)|}\int_{B_r(x)}\Delta u(y)\,dy.$$

若 $\Delta u = 0$，则 $\phi'(r) \equiv 0$，故 $\phi(r) = \lim_{s\to 0^+}\phi(s) = u(x)$；再按球坐标对半径积分 $\int_{B_r(x)} u\,dy = \int_0^r u(x)\,d\alpha_d s^{d-1}\,ds = |B_r(x)|u(x)$，立得实心球平均。反之，反设某点 $\Delta u(x) > 0$，由连续性在充分小球 $B_r(x)$ 上 $\Delta u > 0$，上式给出 $\phi'(r) > 0$，与 $\phi$ 为常数矛盾。$\square$

**推论（$C^2$ 次调和函数的次平均值性质）**：若 $u \in C^2(\Omega)$ 满足 $-\Delta u \le 0$（即 $\Delta u \ge 0$），则上式直接给出 $\phi'(r) \ge 0$，故 $\phi(r)$ 单调不减，从而对一切 $\overline{B_r(x)} \subset \Omega$ 有球面与实心球次平均值不等式
$$u(x) \le \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS, \qquad u(x) \le \frac{1}{|B_r(x)|}\int_{B_r(x)} u\,dy$$
（将球面次平均值乘 $|\partial B_s(x)|$ 后对 $s \in [0, r]$ 积分即得第二式）。

## 2. 由平均值性质自然长出的五条核心刚性

### （一）自动光滑性（命题 4.7）

**命题 4.7**：若 $u \in C(\Omega)$ 满足球面平均值性质 $u(x) = \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS$，则 $u \in C^\infty(\Omega)$ 且调和。特别地，**任意调和函数自动属于 $C^\infty(\Omega)$**。

*核心想法（如何不假定 $u$ 可导，却凭空证明它无穷次可微？）*：把 $u$ 和一个光滑紧支集函数 $\psi \in C_c^\infty(B_\varepsilon(0))$ 做卷积，换元写成
$$(u * \psi)(x) = \int_{B_\varepsilon(0)} u(x - y)\psi(y)\,dy = \int_\Omega u(z)\psi(x - z)\,dz.$$
在第二个积分里，变量 $x$ 只出现在无穷次可微的 $\psi(x - z)$ 中，求任意阶偏导都可以直接移到 $\psi$ 上，所以无论 $u$ 多粗糙（只要连续），$u * \psi$ 都自动是 $C^\infty$ 函数（这就是分析中用光滑核做局部加权平均——即磨光——的机制）。

*构造径向核使 $u * \eta_\varepsilon$ 严格等于 $u$*：取标准径向对称光滑紧支函数 $\eta \in C_c^\infty(B_1(0))$（例如 $|y| < 1$ 时 $\eta(y) = c\exp\!\left(\frac{1}{|y|^2 - 1}\right)$，$|y| \ge 1$ 时为 $0$，选 $c > 0$ 使 $\int_{B_1(0)}\eta = 1$），缩放令 $\eta_\varepsilon(y) := \varepsilon^{-d}\eta(y/\varepsilon) =: \widetilde{\eta}_\varepsilon(|y|)$。在 $\Omega_\varepsilon := \{x \in \Omega : \operatorname{dist}(x, \partial\Omega) > \varepsilon\}$ 上，球坐标下把卷积拆成同心球面积分，每层球面平均都被 $u$ 的平均值性质直接换回 $u(x)$：
$$(u * \eta_\varepsilon)(x) = \int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)\left(\int_{\partial B_r(x)} u(z)\,dS(z)\right)dr = u(x)\int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)|\partial B_r(0)|\,dr = u(x)\int_{B_\varepsilon(0)}\eta_\varepsilon(y)\,dy = u(x).$$
既然 $u$ 在 $\Omega_\varepsilon$ 上严格等于 $C^\infty$ 函数 $u * \eta_\varepsilon$，而 $\varepsilon > 0$ 任意小，故 $u \in C^\infty(\Omega)$；再由定理 4.6 逆命题知 $u$ 调和。$\square$

### （二）强/弱最大值原理与有界域唯一性（注 4.3、定理 4.8、定理 4.9）

**注 4.3（连通性）**：开集 $\Omega$ 连通，是指若 $\Omega = A \cup B$（$A, B$ 为不交相对开集），则 $A = \varnothing$ 或 $B = \varnothing$（等价于既开又闭的子集只能是 $\varnothing$ 与 $\Omega$）。

**定理 4.8（最大值原理）**：设 $\Omega$ 为有界开集，$u \in C^2(\Omega)\cap C(\overline{\Omega})$ 调和，则：（1）*弱最大值原理* $\max_{\overline{\Omega}} u = \max_{\partial\Omega} u$；（2）*强最大值原理* 若 $\Omega$ 连通且存在内点 $x_0 \in \Omega$ 使 $u(x_0) = \max_{\overline{\Omega}} u$，则 $u$ 为常数。（将 $u$ 换为 $-u$ 得最小值原理。）

**证明**：先证（2）。记 $M := \max_{\overline{\Omega}} u$，$A := \{x \in \Omega : u(x) = M\} \ne \varnothing$。因 $u$ 连续，$A$ 在 $\Omega$ 中相对闭；对任意 $x \in A$ 与 $\overline{B_r(x)} \subset \Omega$，由实心球平均值 $M = u(x) = \frac{1}{|B_r(x)|}\int_{B_r(x)} u \le M$，只要球内有任意一点 $u(y) < M$，由连续性它在一个小邻域内严格小于 $M$，积分平均就会严格小于 $M$，矛盾，故 $B_r(x) \subset A$，$A$ 开。由连通性得 $A = \Omega$。

再推（1）：由 $\overline{\Omega}$ 紧致，$u$ 在某点 $x_0 \in \overline{\Omega}$ 取到最大值 $M$；若 $x_0 \in \Omega$，在 $x_0$ 所在连通分支 $\Omega_0$ 上应用（2）知 $u \equiv M$ 于 $\Omega_0$，由连续性在 $\partial\Omega_0 \subset \partial\Omega$ ( 这个包含依赖局部连通 ) 上亦取 $M$。$\square$

**推论（$C^2$ 次调和函数的强/弱最大值原理）**：若 $u \in C^2(\Omega)\cap C(\overline{\Omega})$ 满足 $-\Delta u \le 0$（即 $\Delta u \ge 0$），则上述强最大值原理与完整弱最大值原理 $\max_{\overline{\Omega}} u = \max_{\partial\Omega} u$ 仍原样成立（不含零阶项，无需取 $u^+$）。证明只需把上面实心球平均值换为定理 4.6 推论的实心球次平均值 $M = u(x) \le \frac{1}{|B_r(x)|}\int_{B_r(x)} u \le M$，其余论证一字不变。$\square$

**定理 4.9（有界域泊松方程唯一性）**：有界开集 $\Omega$ 上 $-\Delta u = f$（于 $\Omega$）、$u = g$（于 $\partial\Omega$）在 $C^2(\Omega)\cap C(\overline{\Omega})$ 中的解至多唯一（对两解之差 $\pm(u_1 - u_2)$ 套定理 4.8(1) 即得）。$\square$

### （三）导数的局部估计（定理 4.12）与四条核心推论

**定理 4.12**：设 $u$ 在 $\Omega \subset \mathbb{R}^d$ 中调和，则对一切 $B_r(x_0) \subset \Omega$ 与 $|\alpha| = k$，有
$$|D^\alpha u(x_0)| \le \frac{c_k}{r^{d+k}}\|u\|_{L^1(B_r(x_0))},$$
其中 $c_0 = \frac{1}{\alpha_d}$，$c_k = \frac{(2^{d+1}dk)^k}{\alpha_d}$（$k \ge 1$）。

**核心证明机制（同心薄壳降阶）**：$k = 0$ 即实心球平均值。对任意调和函数 $v$，$\partial_{x_j} v$ 仍调和；用实心球平均值再对向量场 $F = v e_j$ 套散度定理把导数搬到球面边界，得一阶降阶步：
$$|\partial_{x_j} v(x_0)| = \frac{1}{|B_s(x_0)|}\left|\int_{B_s(x_0)}\partial_{x_j} v\,dx\right| = \frac{1}{|B_s(x_0)|}\left|\int_{\partial B_s(x_0)} v\,\nu_j\,dS\right| \le \frac{|\partial B_s|}{|B_s|}\|v\|_{L^\infty(\partial B_s)} = \frac{d}{s}\|v\|_{L^\infty(\partial B_s(x_0))}.$$
- $k = 1$：取 $v = u,\ s = r/2$，对球面上每点 $x \in \partial B_{r/2}(x_0)$ 利用 $B_{r/2}(x) \subset B_r(x_0)$ 与 $k = 0$ 情形把 $\|u\|_{L^\infty}$ 换成 $\frac{2^d}{\alpha_d r^d}\|u\|_{L^1(B_r(x_0))}$，即得 $c_1 = \frac{2^{d+1}d}{\alpha_d}$。
- 一般 $k \ge 2$：写 $D^\alpha u = \partial_{x_j} D^\beta u$，把半径 $r$ 拆成外壳厚 $s$ 与内核 $r - s$，得 $|D^\alpha u(x_0)| \le \frac{d c_{k-1}}{s(r-s)^{d+k-1}}\|u\|_{L^1(B_r(x_0))}$；取近似最优切分 $s = r/k$（把球剥成 $k$ 层等厚薄壳，每层贡献因子 $\sim \frac{dk}{r}$），化简系数即完成归纳（代数验算见附录 C）。$\square$

> 考虑球的泊松核 $K_\rho(x, y) = \frac{\rho^2 - \vert{}x\vert{}^2}{d\alpha_d \rho \vert{}x - y\vert{}^d}$ , 对 $u(x) = \int_{\partial B_\rho(0)} K_\rho(x, y) u(y) \, dS(y)$ 在 $x=0$ 处直接求 $k$ 阶导 $D^\alpha_x$ , 代入公式 $K_\rho(x, y) = \rho^{-(d-1)} K_1(x/\rho, y/\rho)$ , 因为链式法则 $D^\alpha_x K_{\rho}=\rho^{-k}D^\alpha_x K_1$ , 因此$$D^\alpha u(0) = \rho^{-(d-1+k)} \int_{\partial B_\rho(0)} P_\alpha\!\left(\frac{y}{\vert{}y\vert{}}\right) u(y) \, dS(y)$$其中 $P_\alpha(\omega) := \left. D^\alpha_x K_1(x, \omega) \right\vert{}_{x=0}$ . 两边同乘 $\rho^{d-1+k}$，再把半径 $\rho$ 从 $0$ 积到 $r$（左边得到 $\frac{r^{d+k}}{d+k} D^\alpha u(0)$，右边按极坐标直接拼成实心球 $B_r(0)$ 上的体积分），就得到$$D^\alpha u(0) = \frac{d+k}{r^{d+k}} \int_{B_r(0)} P_\alpha\!\left(\frac{y}{\vert{}y\vert{}}\right) u(y) \, dy.$$取绝对值立即有$$\vert{}D^\alpha u(0)\vert{} \le \frac{(d+k) \Vert{}P_\alpha\Vert{}_{L^\infty(S^{d-1})}}{r^{d+k}} \Vert{}u\Vert{}_{L^1(B_r(0))}.$$

> 譬如说 $k=0$ 时 $P_0(\omega) = \frac{1}{d\alpha_d}$ , 乘上 $d$ 恰好是 $\frac{1}{\alpha_d}$ ; $k=1$ 时对 $K_1(x,\omega)$ 求一阶导在 $x=0$ 处得 $P_{e_j}(\omega) = \frac{\omega_j}{\alpha_d}$ , 立刻给出 $\frac{d+1}{\alpha_d}$

由定理 4.12 直接导出四条推论：
1. **应用 1（实解析性）**：若 $u$ 在 $\Omega$ 中调和，则 $u$ 在 $\Omega$ 中实解析。  
   *核心思路*：仅证 Taylor 级数收敛不足以证解析，必须证 Lagrange 余项 $R_N(x) \to 0$，故在邻域 $B_r(x_0)$ 上套一致界（$r = \frac{1}{4}\operatorname{dist}(x_0, \partial\Omega)$，使 $B_r(x) \subset B_{2r}(x_0)$）。定理 4.12 中最危险的增长因子是 $k^k$，而两条初等不等式——由 $e^k = \sum_{m\ge 0}\frac{k^m}{m!} > \frac{k^k}{k!}$ 得 $k^k < e^k k!$，以及由多项式定理 $d^k = (1+\cdots+1)^k = \sum_{|\alpha|=k}\frac{k!}{\alpha!}$ 得 $k! \le d^k \alpha!$——恰好把 $k^k$ 压成 $(de)^k\alpha!$，彻底抵消 Taylor 展开分母里的 $\alpha!$，从而在足够小的球 $B_\rho(x_0)$ 内直接压出 $|R_N(x)| \le M 2^{-N} \to 0$（精确半径 $\rho$ 见附录 C）。$\square$
2. **应用 2 — 定理 4.13（Liouville 定理）**：若 $u$ 在 $\mathbb{R}^d$ 中调和且有界，则 $u$ 为常数。  
   *证明*：取 $k = 1$，因 $\|u\|_{L^1(B_r)} \le \alpha_d r^d \|u\|_{L^\infty}$，得 $|\nabla u(x_0)| \le \frac{\sqrt{d}\,c_1\alpha_d}{r}\|u\|_{L^\infty} \to 0$（$r \to \infty$），故 $\nabla u \equiv 0$。$\square$
3. **补证命题 4.4(3)（半空间有界调和解唯一性，Schwarz 奇反射法）**：设两解之差 $w \in C^2(\mathbb{R}^d_+)\cap C(\overline{\mathbb{R}^d_+})$ 在 $\mathbb{R}^d_+$ 中调和有界且 $w(0, \widetilde{x}) = 0$，要证 $w \equiv 0$。  
   *整体思路*：想直接套有界域最大值原理（定理 4.9），但半空间无界；想套全空间 Liouville 定理（定理 4.13），但 $w$ 只定义在半空间 $\mathbb{R}^d_+$。既然 $w$ 在边界面 $\{x_1 = 0\}$ 上恒为 $0$，自然考虑关于 $\{x_1 = 0\}$ 做**奇延拓**到全空间 $\mathbb{R}^d$：
   $$\widetilde{w}(x_1, \widetilde{x}) := \begin{cases} w(x_1, \widetilde{x}), & x_1 \ge 0, \\ -w(-x_1, \widetilde{x}), & x_1 < 0. \end{cases}$$
   此时 $\widetilde{w}$ 在全空间有界连续，且在上下两个开半空间 $\{x_1 > 0\}$、$\{x_1 < 0\}$ 内显然调和，但**不能直接保证 $\widetilde{w}$ 在折痕 $\{x_1 = 0\}$ 处光滑且调和**。  
   *如何证明 $\widetilde{w}$ 在折痕上调和*：任取折痕上一点 $x_0 = (0, \widetilde{x}_0)$ 及以它为球心的小球 $B_r(x_0)$。既然已经会用球泊松公式在任意球上求解 Dirichlet 问题，我们取 $\widetilde{w}|_{\partial B_r(x_0)}$ 为边值，造出 $B_r(x_0)$ 内唯一的调和函数：
   $$v(x) := \int_{\partial B_r(x_0)} K_{B_r(x_0)}(x, y)\,\widetilde{w}(y)\,dS(y), \qquad K_{B_r(x_0)}(x, y) = \frac{r^2 - |x - x_0|^2}{d\alpha_d r\,|x - y|^d}.$$
   记关于 $\{x_1 = 0\}$ 的反射为 $Rx := (-x_1, \widetilde{x})$。由于球心 $x_0$ 就在折痕上，球泊松核 $K_{B_r(x_0)}(x, y)$ 只依赖 $|x - x_0|$ 与点间距离 $|x - y|$，在反射下严格不变（$K_{B_r(x_0)}(Rx, Ry) = K_{B_r(x_0)}(x, y)$），而边值 $\widetilde{w}(Ry) = -\widetilde{w}(y)$ 是奇函数，作换元 $y = Rz$ 直接算出：
   $$v(Rx) = \int_{\partial B_r(x_0)} K_{B_r(x_0)}(Rx, Rz)\,\widetilde{w}(Rz)\,dS(z) = -\int_{\partial B_r(x_0)} K_{B_r(x_0)}(x, z)\,\widetilde{w}(z)\,dS(z) = -v(x).$$
   因此 $v$ 也是奇函数，从而在球内折痕 $B_r(x_0)\cap\{x_1 = 0\}$ 上恒为 $0$（恰好等于 $\widetilde{w}$）。于是分别看 $\widetilde{w}$ 已知调和的两个有界半球 $B_r^+(x_0) := B_r(x_0)\cap\{x_1 > 0\}$ 与 $B_r^-(x_0) := B_r(x_0)\cap\{x_1 < 0\}$：它们的边界都由外半球面（按 $v$ 的构造与 $\widetilde{w}$ 相等）和折痕底面（两者均为 $0$）拼成，故在每个半球上 $v$ 与 $\widetilde{w}$ 均调和且边界值全同，由有界域唯一性（定理 4.9）得 $v \equiv \widetilde{w}$ 于整个 $B_r(x_0)$。这就证明了 $\widetilde{w}$ 在折痕上也调和，从而 $\widetilde{w}$ 在全空间 $\mathbb{R}^d$ 调和有界；由 Liouville 定理（定理 4.13）知 $\widetilde{w}$ 为常数，再由 $\widetilde{w}(0, \widetilde{x}) = 0$ 得 $w \equiv 0$。$\square$
4. **应用 3 — 命题 4.14**：设 $f \in C_c^2(\mathbb{R}^d)$ 且 $d \ge 3$，则 $-\Delta u = f$ 于 $\mathbb{R}^d$ 的全部有界 $C^2$ 解恰为 $u(x) = (\Phi * f)(x) + c$（$c \in \mathbb{R}$）。  
   *证明*：$d \ge 3$ 时 $\Phi(x) = c_d|x|^{2-d} \to 0$ 保证特解 $\Phi * f$ 有界，任意另一有界解与之差全空间调和有界故为常数。（对比：$d = 2$ 时 $\Phi(x) = -\frac{1}{2\pi}\log|x|$ 在无穷远发散，若 $\int f \ne 0$ 则 $\Phi * f$ 无界。）$\square$

### （四）Harnack 不等式（定理 4.15）

**定理 4.15**：设 $u \ge 0$ 在 $\Omega$ 中调和，$V \Subset \Omega$ 为连通开集，则存在仅依赖 $V, \Omega, d$（与具体函数 $u$ 无关）的常数 $C \ge 1$，使得
$$\sup_V u \le C \inf_V u.$$

**证明**：核心观察是 $u \ge 0$ 时扩大积分域积分绝不减小。取 $r := \frac{1}{4}\operatorname{dist}(V, \partial\Omega) > 0$，若两点 $p, q$ 距 $\partial\Omega$ 超过 $2r$ 且 $|p - q| \le r$，就有 $B_r(q) \subset B_{2r}(p) \subset \Omega$，由实心球平均值性质得体积比估计
$$u(p) = \frac{1}{\alpha_d(2r)^d}\int_{B_{2r}(p)} u\,dz \ge \frac{1}{2^d\alpha_d r^d}\int_{B_r(q)} u\,dz = 2^{-d} u(q).$$
因 $\overline{V}$ 紧致且 $V$ 连通，用有限个半径 $r/2$ 的开球覆盖 $\overline{V}$，这族球的邻接图必连通（否则可将 $V$ 拆为两个非空不交开集），任意 $x, y \in V$ 间存在至多 $N$ 步邻近点链（细节见附录 C），迭代得 $u(x) \le 2^{dN} u(y)$。$\square$

### （五）横向对比：热方程的平均值公式（定理 4.11）

拉普拉斯平均值用的球面 $\partial B_r(x)$ 恰好是基本解 $\Phi(x - y)$ 的等值面。热方程 $u_t = \Delta u$ 类比地取热核 $G(t, x) := (4\pi t)^{-d/2}\exp\!\left(-\frac{|x|^2}{4t}\right)$（$t > 0$）的等值面，定义完全落在过去时间 $s \le t$ 内的时空热球
$$E(t, x; r) := \left\{(s, y) \in \mathbb{R}^{d+1} : s \le t,\ G(t-s, x-y) \ge \frac{1}{r^d}\right\}.$$

**定理 4.11（Evans §2.3.2 定理 3）**：设 $u \in C^{1,2}(\Omega_T)$（$\Omega_T := \Omega \times (0, T]$）满足 $u_t = \Delta u$，则当 $E(t, x; r) \subset \Omega_T$ 时有
$$u(t, x) = \frac{1}{4r^d}\iint_{E(t, x; r)} u(s, y)\frac{|x - y|^2}{(t - s)^2}\,dy\,ds.$$
右端仅依赖 $s \le t$ 体现热传导的因果性。证明骨架与定理 4.6 同源（完整过程见 Evans §2.3.2 定理 3）：平移至 $(0, 0)$ 后作抛物缩放 $(s, y) \mapsto (r^2 s, r y)$ 对 $r$ 求导，引入在边界 $\partial E(0,0;r)\setminus\{(0,0)\}$ 上为零的辅助函数 $\psi(s, y) := -\frac{d}{2}\log(-4\pi s) + \frac{|y|^2}{4s} + d\log r$ 分部积分证得 $\phi'(r) = 0$，最后算得归一化常数 $\iint_{E(0,0;1)}\frac{|y|^2}{s^2}\,dy\,ds = 4$。

---

# 4.4–4.5 脱离显式解与平均值性质的普适稳定性工具

**问题**：当方程加入非负零阶项变为 $Lu := -\Delta u + c(x)u = f$（$c \in C(\Omega),\ c \ge 0$）时，基本解与平均值性质均不再成立。如何不依赖显式解，建立解对数据 $(f, g)$ 的 $L^2$ 与 $L^\infty$ 先验估计？

## 4.4 $L^2$ 稳定性：能量方法与 Poincaré 不等式

考察齐次边值问题 $-\Delta u + c(x)u = f$（于 $\Omega$）、$u = 0$（于 $\partial\Omega$）。

**引理（经典 Poincaré 不等式，对应后文定理 4.28）**：设 $\Omega \subset [0, L]\times\mathbb{R}^{d-1}$ 为有界开集，$u \in C^1(\Omega)\cap C(\overline{\Omega})$ 且 $u|_{\partial\Omega} = 0$，则
$$\int_\Omega |u(x)|^2\,dx \le L^2 \int_\Omega |\nabla u(x)|^2\,dx.$$

**证明与直观**：既然 $\Omega$ 有界且 $u$ 在边界为 $0$，从域内任意点 $(x_1, \widetilde{x})$ 沿 $x_1$ 轴向左走到首次碰壁点 $(a, \widetilde{x}) \in \partial\Omega$，路程不超过条带宽度 $L$，函数值受限于该线段上导数的累积。由微积分基本定理与 Cauchy–Schwarz：
$$|u(x_1, \widetilde{x})|^2 = \left|\int_a^{x_1}\partial_{x_1} u(s, \widetilde{x})\,ds\right|^2 \le (x_1 - a)\int_a^{x_1}|\partial_{x_1} u|^2\,ds \le L\int_{\{s:(s,\widetilde{x})\in\Omega\}}|\nabla u|^2\,ds.$$
先对 $x_1$ 积分（区间总长 $\le L$ 乘出第二个因子 $L$），再对 $\widetilde{x}$ 积分即证。（这也解释了无界域为何不能用：无界域上函数可以极其平缓地爬升到很大高度，梯度几乎为 $0$ 而 $\int u^2$ 很大。）$\square$

**命题 4.16（$L^2$ 稳定性估计）**：设 $u \in C^2(\overline{\Omega})$ 满足 $-\Delta u + cu = f$、$u|_{\partial\Omega} = 0$，$c \ge 0,\ f \in L^2(\Omega)$（无界域时附加 $u, \nabla u \in L^2(\Omega)$ 且无穷远边界项为零）。
1. 若 $\Omega$ **有界**，存在仅依赖 $\Omega$ 直径的常数 $C > 0$，使 $\displaystyle\int_\Omega |u|^2\,dx + \int_\Omega |\nabla u|^2\,dx \le C\int_\Omega f^2\,dx$；
2. 若进一步有 **$c(x) \ge c_0 > 0$**，则对**任意区域 $\Omega$** 均有 $\displaystyle\int_\Omega |\nabla u|^2\,dx + \frac{c_0}{2}\int_\Omega |u|^2\,dx \le \frac{1}{2c_0}\int_\Omega f^2\,dx$。

**证明**：方程两边乘 $u$ 积分并套格林第一公式（边界项因 $u|_{\partial\Omega} = 0$ 消失），得能量等式
$$\int_\Omega |\nabla u|^2\,dx + \int_\Omega c(x)|u|^2\,dx = \int_\Omega f u\,dx.$$
对右端用带参数 Cauchy–Young 不等式 $|fu| \le \frac{1}{2\varepsilon}f^2 + \frac{\varepsilon}{2}u^2$，核心是把右端的 $\frac{\varepsilon}{2}\int u^2$ 吸收回左端：
1. 有界域时丢去 $\int c|u|^2 \ge 0$，代入 Poincaré 不等式（记 $K = L^2$）得 $\int|\nabla u|^2 \le \frac{1}{2\varepsilon}\int f^2 + \frac{\varepsilon K}{2}\int|\nabla u|^2$；取 $\varepsilon = 1/K$ 移项得 $\int|\nabla u|^2 \le K\int f^2$，再套一次 Poincaré 不等式 $\int_\Omega |u|^2\,dx \le K\int_\Omega |\nabla u|^2\,dx \le K^2\int_\Omega f^2\,dx$ 并把两式加起来即证（可取 $C = K(K + 1)$）。
2. $c \ge c_0 > 0$ 时左端自带 $c_0\int|u|^2$，直接取 $\varepsilon = c_0$ 移项吸收即证。$\square$

## 4.5 $L^\infty$ 稳定性：弱最大值原理、比较原理与屏障函数

本节固定有界开集 $\Omega \subset \mathbb{R}^d$ 与算子 $Lu := -\Delta u + c(x)u$（$c \in C(\Omega),\ c \ge 0$）。

**命题 4.10 / 引理 4.19（含零阶项算子的弱最大值原理，合并原讲义两处重复命题）**：若 $u \in C^2(\Omega)\cap C(\overline{\Omega})$ 满足 $Lu \le 0$ 于 $\Omega$，则
$$\max_{\overline{\Omega}} u \le \max_{\partial\Omega} u^+, \qquad u^+ := \max(u, 0).$$

**证明**：先处理严格次解 $Lu < 0$。纯靠多元微积分二阶极值条件——若最大值点 $x_0$ 落在内部且 $u(x_0) > 0$，则该点曲面向上凸，$\operatorname{Hess} u(x_0)$ 半负定（各 $\partial_{x_i}^2 u(x_0) \le 0$），故 $-\Delta u(x_0) \ge 0$；又 $c(x_0)u(x_0) \ge 0$，两项同号相加得 $Lu(x_0) \ge 0$，矛盾。故必有 $x_0 \in \partial\Omega$ 或 $u(x_0) \le 0$。

再处理一般次解 $Lu \le 0$（注意避开符号陷阱：不能用 $u - \varepsilon|x|^2$，因 $-\Delta(-\varepsilon|x|^2) = +2d\varepsilon > 0$ 符号反了；也不能直接用 $u + \varepsilon|x|^2$，因 $+c\varepsilon|x|^2$ 在 $c$ 大时会抵消 $-2d\varepsilon$）。两种正确做法任选其一：
- *方法一*：限制到开集 $V := \{x \in \Omega : u(x) > 0\}$ 上丢掉非负项 $cu$ 归约到 $-\Delta u \le 0$，对 $v_\varepsilon := u + \varepsilon|x|^2$ 得 $-\Delta v_\varepsilon = -\Delta u - 2d\varepsilon < 0$，由严格情形（$c \equiv 0$）得 $\max_{\overline{V}} v_\varepsilon = \max_{\partial V} v_\varepsilon$，令 $\varepsilon \to 0^+$ 即证；
- *方法二*：取足够大的常数 $M$ 使 $\Omega$ 上恒有 $e^{x_1} - M \le 0$，令 $u_\varepsilon := u + \varepsilon(e^{x_1} - M)$，则 $Lu_\varepsilon = Lu - \varepsilon e^{x_1} + c\varepsilon(e^{x_1} - M) < 0$，由严格情形令 $\varepsilon \to 0^+$ 即证。$\square$

**推论（无零阶项 $-\Delta u \le 0$ 的完整弱最大值原理，$+\varepsilon|x|^2$ 直接证明）**：当 $c \equiv 0$ 时不需要 $u^+$，直接有 $\max_{\overline{\Omega}} u = \max_{\partial\Omega} u$。不依赖平均值性质，直接令 $v_\varepsilon := u + \varepsilon|x|^2$，则全区域上严格满足 $-\Delta v_\varepsilon = -\Delta u - 2d\varepsilon < 0$，故 $v_\varepsilon$ 不可能在任何内点取最大值（否则该点处 $-\Delta v_\varepsilon \ge 0$ 矛盾），于是 $\max_{\overline{\Omega}} v_\varepsilon = \max_{\partial\Omega} v_\varepsilon$；令 $\varepsilon \to 0^+$ 即得 $\max_{\overline{\Omega}} u = \max_{\partial\Omega} u$。$\square$

**引理 4.18（比较原理）**：若 $u, v \in C^2(\Omega)\cap C(\overline{\Omega})$ 满足 $Lu \le Lv$ 于 $\Omega$ 且 $u \le v$ 于 $\partial\Omega$，则 $u \le v$ 于 $\overline{\Omega}$（对 $w = u - v$ 应用含零阶项弱最大值原理即得）。$\square$

**定理 4.17（$L^\infty$ 稳定性估计）**：设 $u \in C^2(\Omega)\cap C(\overline{\Omega})$ 满足 $-\Delta u + c(x)u = f$（于 $\Omega$）、$u = g$（于 $\partial\Omega$），其中 $c \ge 0$ 且 $f$ 有界。则存在仅依赖 $\Omega$ 直径的常数 $C > 0$，使得
$$\max_{\overline{\Omega}}|u| \le C\left(\sup_\Omega|f| + \max_{\partial\Omega}|g|\right).$$

**证明（屏障函数法）**：核心想法是构造一个“屋顶函数” $w \ge 0$，使它在边界垫得比数据高（$w|_{\partial\Omega} \ge G := \max_{\partial\Omega}|g|$）且在区域内弯曲得比解更陡（$Lw \ge F := \sup_\Omega|f|$），比较原理就强迫 $-w \le u \le w$。平移使 $\Omega \subset [-L, L]\times\mathbb{R}^{d-1}$，直接取二次抛物面屏障
$$w(x) := G + \frac{F}{2}(L^2 - x_1^2).$$
在 $\overline{\Omega}$ 上有 $w \ge G \ge 0$（故 $\partial\Omega$ 上 $w \ge \pm g$），在 $\Omega$ 内有 $Lw = F + cw \ge F \ge \pm f$。分别对 $u, w$ 与 $-u, w$ 用引理 4.18 即得
$$\max_{\overline{\Omega}}|u| \le \max_{\overline{\Omega}} w \le G + \frac{L^2}{2}F \le \max\!\left(1, \frac{L^2}{2}\right)\left(\sup_\Omega|f| + \max_{\partial\Omega}|g|\right). \qquad \square$$
*(注：若算子再含一阶漂移项 $Lu = -\Delta u + b(x)\cdot\nabla u + c(x)u$，二次项的一阶导数可能抵消曲率项，此时改用指数屏障 $w(x) = G + F(M - \lambda e^{\mu x_1})$，取 $\mu$ 足够大使 $\mu^2 - \|b\|_{L^\infty}\mu > 0$ 再取 $\lambda, M$ 使 $Lw \ge F$ 且 $M \ge \lambda e^{\mu L}$；对无一阶项情形取 $\mu = 1,\ \lambda = e^L,\ M = e^{2L}$ 亦得较松估计 $G + e^{2L}F$。)*

---

## 附录：可供查阅的技术验算细节

### 附录 A（§4.1 定理 4.1 的收敛阶与 $d = 1$ 验算）

- **球内积分 $I_\varepsilon$**：$\int_{B_\varepsilon(0)}|\Phi(y)|\,dy$ 在 $d = 1$ 与 $d \ge 3$ 时为 $O(\varepsilon^2)$，在 $d = 2$ 时为 $O(\varepsilon^2|\log\varepsilon|)$，故 $|I_\varepsilon| \to 0$。
- **内球面第一项 $J_{\varepsilon, 1}$**：$|J_{\varepsilon, 1}| \le \|Df\|_{L^\infty}\int_{\partial B_\varepsilon(0)}|\Phi(y)|\,dS(y)$，在 $d = 1$ 与 $d \ge 3$ 时为 $O(\varepsilon)$，在 $d = 2$ 时为 $O(\varepsilon|\log\varepsilon|)$，故 $J_{\varepsilon, 1} \to 0$。
- **内球面第二项 $J_{\varepsilon, 2}$ 在 $d = 1$ 的验算**：$\partial B_\varepsilon(0) = \{-\varepsilon, \varepsilon\}$，指向 $(-\varepsilon, \varepsilon)$ 内部的方向在 $\varepsilon$ 处为 $-1$、在 $-\varepsilon$ 处为 $+1$，而 $\Phi(y) = -\frac{1}{2}|y|$ 在两处的内法向导数均为 $+\frac{1}{2}$，和恰为 $1$，故 $J_{\varepsilon, 2} = -\frac{1}{2}(f(x-\varepsilon) + f(x+\varepsilon)) \to -f(x)$。

### 附录 B（§4.2 定理 4.5、命题 4.4 与球泊松核的展开计算）

**1. 定理 4.5 双球挖空极限**：在 $\partial B_\varepsilon(x)$ 上，$w$ 光滑而 $v(z) = \Phi(z-x) - \phi^x(z)$（$\phi^x$ 在 $x$ 附近光滑），故 $\int_{\partial B_\varepsilon(x)} v\frac{\partial w}{\partial\nu}\,dS \to 0$，而 $\int_{\partial B_\varepsilon(x)} w\frac{\partial v}{\partial\nu}\,dS = \int_{\partial B_\varepsilon(x)} w\frac{\partial\Phi(z-x)}{\partial\nu}\,dS + o(1) \to w(x)$；同理第二球面趋于 $-v(y)$，故 $w(x) = v(y)$。

**2. 命题 4.4（半空间泊松公式）的完整解析估计**：在任意紧子集 $E \Subset \mathbb{R}^d_+$ 上（$x_1 \ge \delta_0 > 0$），有 $|D_x^\alpha K(x, \widetilde{y})| \le C_{\alpha, E}(1 + |\widetilde{y}|)^{-d} \in L^1(\mathbb{R}^{d-1})$，结合 $g$ 有界由控制收敛定理得 $u \in C^\infty$ 且 $\Delta u = 0$（由 $|y - \overline{x}| = |\overline{y} - x|$ 知 $G(x, y) = G(y, x)$，故 $x \mapsto K(x, \widetilde{y})$ 调和）。

对尾部积分估计：固定 $\widetilde{y}_0$ 与 $\delta > 0$，当 $|\widetilde{x} - \widetilde{y}_0| < \delta/2$ 且 $|\widetilde{y} - \widetilde{y}_0| \ge \delta$ 时，三角不等式给出 $|\widetilde{x} - \widetilde{y}| \ge \frac{1}{2}|\widetilde{y} - \widetilde{y}_0|$，于是
$$\int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta} K(x, \widetilde{y})\,d\widetilde{y} \le \frac{2^{d+1}x_1}{d\alpha_d}\int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta}\frac{d\widetilde{y}}{|\widetilde{y}-\widetilde{y}_0|^d} = C_\delta x_1 \longrightarrow 0 \qquad (x_1 \to 0^+)$$
（$\mathbb{R}^{d-1}$ 上球坐标体积元为 $r^{d-2}dr$，$\int_\delta^\infty r^{-d}\cdot r^{d-2}\,dr = \delta^{-1} < \infty$）。

**3. 球泊松核的链式法则展开与尾部估计**：对 $x \in B_R(0)\setminus\{0\},\ y \in \partial B_R(0)$，由统一梯度公式、$\frac{|x|^2}{R^2}\overline{x}_j = x_j$ 与引理 4.3 得
$$\partial_{y_j}\Phi(y-x) = -\frac{1}{d\alpha_d}\frac{y_j - x_j}{|y-x|^d},$$
$$\partial_{y_j}\Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right) = -\frac{1}{d\alpha_d}\frac{\frac{|x|^2}{R^2}y_j - x_j}{|y-x|^d}.$$
与 $\nu(y) = y/R$ 点积并利用 $\sum y_j^2 = R^2$，立得 $\frac{\partial G}{\partial\nu_y}(x, y) = -\frac{R^2 - |x|^2}{d\alpha_d R|x - y|^d}$；$x = 0$ 时 $-\frac{\partial G}{\partial\nu_y}(0, y) = \frac{1}{d\alpha_d R^{d-1}}$ 一致。

对球上尾部估计：当 $|x - y_0| < \delta/2$ 时在 $\partial B_R(0)\cap\{|y - y_0| \ge \delta\}$ 上有 $|x - y| \ge \delta/2$，故
$$\int_{\partial B_R(0)\cap\{|y-y_0|\ge\delta\}} K(x, y)\,dS(y) \le \frac{R^2 - |x|^2}{d\alpha_d R(\delta/2)^d}|\partial B_R(0)| \longrightarrow 0 \qquad (x \to y_0).$$

### 附录 C（§4.3 定理 4.12、实解析性与 Harnack 不等式的精确估算）

**1. 定理 4.12 归纳步系数化简**：取 $s = \frac{r}{k},\ r - s = \frac{k-1}{k}r$，代入 $c_{k-1} = \frac{(2^{d+1}d(k-1))^{k-1}}{\alpha_d}$：
$$\frac{d c_{k-1}}{(r/k)\bigl(\frac{k-1}{k}r\bigr)^{d+k-1}} = \frac{2^{(d+1)(k-1)}d^k k^k}{\alpha_d r^{d+k}}\left(\frac{k}{k-1}\right)^d < \frac{(2^{d+1}dk)^k}{\alpha_d r^{d+k}} = \frac{c_k}{r^{d+k}}$$
（因 $k \ge 2 \implies (k/(k-1))^d \le 2^d < 2^{d+1}$）。

**2. 实解析性精确收敛半径**：记 $M := \frac{1}{\alpha_d r^d}\|u\|_{L^1(B_{2r}(x_0))}$，在 $B_r(x_0)$ 上一致界为 $\|D^\alpha u\|_{L^\infty(B_r(x_0))} \le M\left(\frac{2^{d+1}d^2 e}{r}\right)^{|\alpha|}\alpha!$。对一元函数 $g(\tau) = u(x_0 + \tau(x - x_0))$ 写 $N$ 阶 Lagrange 余项并取 $\tau = 1$，存在 $\theta \in [0, 1]$ 使
$$|R_N(x)| = \left|\sum_{|\alpha|=N}\frac{D^\alpha u(x_0 + \theta(x-x_0))}{\alpha!}(x-x_0)^\alpha\right| \le \sum_{|\alpha|=N} M\left(\frac{2^{d+1}d^2 e}{r}\right)^N |x-x_0|^N.$$
取 $\rho := \frac{r}{2^{d+2}d^3 e}$（$< r$），当 $|x - x_0| < \rho$ 时因阶数为 $N$ 的多重指标不超过 $d^N$ 个，得 $|R_N(x)| \le M d^N (2d)^{-N} = M 2^{-N} \to 0$。

**3. 定理 4.15 球链细节**：令 $r = \frac{1}{4}\operatorname{dist}(V, \partial\Omega)$，用有限个球 $\{B_{r/2}(z_j)\}_{j=1}^N$（$z_j \in \overline{V}$）覆盖紧集 $\overline{V}$，球内各点距 $\partial\Omega$ 至少为 $4r - \frac{r}{2} = \frac{7}{2}r > 2r$。由邻接图连通，对任意 $x, y \in V$ 取不重复相交球链 $B_{r/2}(z_{j_1}), \dots, B_{r/2}(z_{j_m})$（$m \le N$），令 $w_0 = x,\ w_m = y$ 并在相邻两球交集取点 $w_i$，则每对相邻点同在一半径 $r/2$ 的球内故 $|w_{i-1} - w_i| < r$，迭代 $m \le N$ 次得 $u(x) \le 2^{dN} u(y)$。
