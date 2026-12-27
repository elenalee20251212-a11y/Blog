---
title: notes-on-elliptic-equation-1
date: 2026-12-26
category: miscellaneous/inbox/unclassified
---
# 偏微分方程讲义（4.1–4.5）：拉普拉斯方程与泊松方程

> **预设读者基础**：对多元微积分（链式法则、分部积分、散度定理、极坐标/球坐标积分）、常微分方程基础以及实分析基础（$L^1/L^2/L^\infty$ 范数、一致收敛、控制收敛定理）有一定了解；可能接触过傅里叶变换、热方程或复分析中的调和函数（不知道也不影响阅读，文中用到时会给出完整性质并自洽处理）；尚未系统学过拉普拉斯方程的基本解、格林函数、平均值理论、调和函数正则性以及能量法/最大值原理稳定性估计。
>
> **阅读说明**：本文档的“预备工具”与“整体思路与核心纲领”本身完全自洽，覆盖课程讲义 4.1–4.5 的全部核心思想、直观、命题与关键技术细节；后文 §4.1–4.5 为对应的严谨正文，完整收录原课程讲义的全部命题、引理、定理、注记与物理例子（以 Evans《Partial Differential Equations》(2nd Ed.) 为基准，修正了原讲义中的多处符号错误、定理方向颠倒与论证缺口），供按编号查证细节。

---

## 预备工具（常用前置与几何直观）

全文固定空间维数 $d \ge 1$，记开球 $B_r(x) := \{y \in \mathbb{R}^d : |y - x| < r\}$，记 $\alpha_d := |B_1(0)| = \frac{\pi^{d/2}}{\Gamma(d/2+1)}$ 为 $\mathbb{R}^d$ 中单位球体积（前几个例子是 $\alpha_1 = 2,\ \alpha_2 = \pi,\ \alpha_3 = \frac{4}{3}\pi$），则半径为 $r$ 的球体积与球面积分别为
$$|B_r(x)| = \alpha_d r^d, \qquad |\partial B_r(x)| = \frac{d}{dr}(\alpha_d r^d) = d\alpha_d r^{d-1}$$
（球面积恰好是球体积对半径的导数：半径增加 $dr$ 时，球体多出一层厚度为 $dr$ 的球壳，其体积为 $|\partial B_r|\,dr$）。

以下是后文反复用到的六条基础工具：

1. **散度定理（Gauss–Green 定理）**：设 $\Omega \subset \mathbb{R}^d$ 为有界 $C^1$ 区域（或分段 $C^1$ 区域），$\nu$ 为 $\partial\Omega$ 上的**向外单位法向量**，$F \in C^1(\overline{\Omega}; \mathbb{R}^d)$，则
   $$\int_\Omega \operatorname{div} F\,dx = \int_{\partial\Omega} F\cdot\nu\,dS.$$
   - *几何直观*：把向量场 $F = (F_1, \dots, F_d)$ 看作空间中的流速场。右端 $\int_{\partial\Omega} F\cdot\nu\,dS$ 计算的是单位时间流出边界 $\partial\Omega$ 的总体积；内部一个体积微元 $dx_1\cdots dx_d$ 在无穷小时间 $dt$ 内，沿 $x_1$ 方向两侧的速度差为 $\partial_{x_1} F_1\,dx_1$，引起的体积变化为 $(\partial_{x_1} F_1\,dx_1)\,dx_2\cdots dx_d\,dt$，除以 $dt$ 得该方向对体积变化率的贡献为 $\partial_{x_1} F_1\,dx_1\cdots dx_d$，各方向相加即体积膨胀率 $\operatorname{div} F$。相邻微元公共面上的流入与流出互相抵消，故全区域体积膨胀率积分等于流出边界的总体积通量。

2. **格林第一公式（散度乘积法则的积分）**：对 $u \in C^1(\overline{\Omega}),\ v \in C^2(\overline{\Omega})$，对向量场 $F = u\nabla v$ 应用散度乘积法则 $\operatorname{div}(u\nabla v) = \nabla u\cdot\nabla v + u\Delta v$ 并套散度定理，得
   $$\int_{\partial\Omega} u\frac{\partial v}{\partial\nu}\,dS = \int_\Omega \nabla u\cdot\nabla v\,dx + \int_\Omega u\Delta v\,dx,$$
   移项常写作分部积分形式：
   $$\int_\Omega (-\Delta v)u\,dx = \int_\Omega \nabla u\cdot\nabla v\,dx - \int_{\partial\Omega} u\frac{\partial v}{\partial\nu}\,dS,$$
   其中 $\frac{\partial v}{\partial\nu} := \nabla v\cdot\nu$ 为外法向导数。
   - *两个高频特例*：
     - 取 $u \equiv 1$：$\displaystyle\int_\Omega (-\Delta v)\,dx = -\int_{\partial\Omega}\frac{\partial v}{\partial\nu}\,dS$（内部源项总和等于边界负通量）；
     - 取 $u = v$ 且 $v|_{\partial\Omega} = 0$：$\displaystyle\int_\Omega (-\Delta v)v\,dx = \int_\Omega |\nabla v|^2\,dx \ge 0$（这直接说明零边值下的 $-\Delta$ 是正算子）。
   - *几何直观（建立在已知散度定理直观之上，分三层看清）*：
     1. **微观层**：把 $u\nabla v$ 看作速度场 $\nabla v$ 乘以逐点变化的标量权重 $u$（用流场 $\nabla v$ 输运权重 $u$）。$\operatorname{div}(u\nabla v) = \nabla u\cdot\nabla v + u\Delta v$ 把总散度拆成两项：$u\Delta v$ 是流场 $\nabla v$ 自身的体积膨胀率 $\Delta v$ 乘以当前权重 $u$；而回忆 $\nabla u\cdot\mathbf{n}$ 是 $u$ 沿方向 $\mathbf{n}$ 的方向导数，所以 $\nabla u\cdot\nabla v$ 正是微元顺着速度场 $\nabla v$ 移动时所读到的权重变化率——严格地说，若质点沿 $\nabla v$ 的流线 $\varphi_t(x)$ 运动（满足 $\varphi_0(x) = x,\ \left.\frac{d}{dt}\right|_{t=0}\varphi_t(x) = \nabla v(x)$），由链式法则有 $\left.\frac{d}{dt}\right|_{t=0} u(\varphi_t(x)) = \nabla u(x)\cdot\nabla v(x)$。
     2. **宏观直观层**：将上式在 $\Omega$ 上积分，左边由散度定理是单位时间穿过边界 $\partial\Omega$ 的总权重通量；右边除内部流场膨胀“挤出去”的权重 $\int_\Omega u\Delta v\,dx$ 外，还有 $\int_\Omega \nabla u\cdot\nabla v\,dx$ 这一部分——对应从流入点开始沿着流速方向一直走到流出点的路径上，即便流速本身没有膨胀，由于出口与入口处权重 $u$ 不同，每一小段上“出口权重减入口权重”乘以通量/流速累加起来的净权重通量。
     3. **严格化表述**：把上述宏观图景严格写出来，就是从两种视角计算随流 $\varphi_t$ 移动的区域总权重 $M(t) := \int_{\varphi_t(\Omega)} u(y)\,dy$ 在 $t = 0$ 处的导数 $M'(0)$。站在边界看，内部重叠部分抵消，净增量只来自边界薄壳，给出 $M'(0) = \int_{\partial\Omega} u(\nabla v\cdot\nu)\,dS$；作变量代换 $y = \varphi_t(x)$ 拉回固定域得 $M(t) = \int_\Omega u(\varphi_t(x))\det(D\varphi_t(x))\,dx$，因 $\left.\frac{d}{dt}\right|_{t=0}\det(D\varphi_t(x)) = \operatorname{tr}(\operatorname{Hess} v(x)) = \Delta v(x)$，对乘积求导立得
        $$M'(0) = \underbrace{\int_\Omega \bigl(\nabla u(x)\cdot\nabla v(x)\bigr)\,dx}_{\text{微元沿流线挪动，踩到了不同的 } u} \;+\; \underbrace{\int_\Omega u(x)\,\Delta v(x)\,dx}_{\text{微元自身胀缩，覆盖体积变了}}.$$
        两种视角算出的 $M'(0)$ 相等，即得格林第一公式。

3. **格林第二公式**：对 $u, v \in C^2(\overline{\Omega})$，将格林第一公式中的 $u, v$ 互换后相减（对称交叉项 $\int_\Omega \nabla u\cdot\nabla v\,dx$ 消去），得
   $$\int_\Omega (u\Delta v - v\Delta u)\,dx = \int_{\partial\Omega}\left(u\frac{\partial v}{\partial\nu} - v\frac{\partial u}{\partial\nu}\right)dS,$$
   等价写作 $\int_\Omega \bigl(v(-\Delta u) - u(-\Delta v)\bigr)\,dx = \int_{\partial\Omega}\left(u\frac{\partial v}{\partial\nu} - v\frac{\partial u}{\partial\nu}\right)dS$。特别地，当 $u, v$ 在 $\partial\Omega$ 上为零时，边界项消失，说明零边值下的 $-\Delta$ 是**对称算子**（这直接用于把 $\Delta$ 从一个函数搬到另一个函数上，以及证明格林函数对称性）。

4. **球坐标（余面积）积分公式**：对球上可积函数 $f$，把实心球按半径切分成同心球面：
   $$\int_{B_r(x)} f(y)\,dy = \int_0^r \left(\int_{\partial B_s(x)} f\,dS\right)ds.$$

5. **卷积与带参数 Cauchy–Young 不等式**：
   - 两函数在 $\mathbb{R}^d$ 上的卷积定义为 $(f * g)(x) := \int_{\mathbb{R}^d} f(x-y)g(y)\,dy = \int_{\mathbb{R}^d} f(y)g(x-y)\,dy$（作代换 $z = x - y$ 即得后一等号）。
   - 对任意实数 $a, b$ 与参数 $\varepsilon > 0$，由 $\bigl(\varepsilon^{-1/2}|a| - \varepsilon^{1/2}|b|\bigr)^2 \ge 0$ 展开即得 $|ab| \le \frac{1}{2\varepsilon}a^2 + \frac{\varepsilon}{2}b^2$。

6. **傅里叶变换的基本性质（§4.1.1 启发推导所需黑盒）**：采用约定 $\widehat{f}(\xi) := \int_{\mathbb{R}^d} f(x)e^{-2\pi i x\cdot\xi}\,dx$，逆变换 $g^\vee(x) = \int_{\mathbb{R}^d} g(\xi)e^{2\pi i x\cdot\xi}\,d\xi$。它满足四条标准性质：
   - **微分变乘法**：$\widehat{\partial_{x_j} f}(\xi) = 2\pi i \xi_j \widehat{f}(\xi)$，从而 $\widehat{-\Delta f}(\xi) = 4\pi^2|\xi|^2\widehat{f}(\xi)$；
   - **Dirac 分布的像**：$\widehat{\delta_0}(\xi) = 1$；
   - **旋转相容**：对正交矩阵 $O \in O(d)$，$(f\circ O)^\wedge(\xi) = \widehat{f}(O\xi)$（逆变换同理）；
   - **缩放相容**：对 $\lambda > 0$，若 $f_\lambda(x) = f(\lambda x)$，则 $\widehat{f_\lambda}(\xi) = \lambda^{-d}\widehat{f}(\lambda^{-1}\xi)$。

---

## 整体思路与核心纲领

本讲义研究最基本的椭圆型偏微分方程——**拉普拉斯方程（Laplace equation）**与**泊松方程（Poisson equation）**：
$$\Delta u = 0, \qquad -\Delta u = f$$
（其中 $\Delta u := \sum_{i=1}^d \partial_{x_i}^2 u = \operatorname{tr}(\operatorname{Hess} u)$）。

先用两行微积分看清 **$\Delta u(x)$ 究竟衡量什么**：对 $u \in C^2$，在点 $x$ 处作二阶泰勒展开 $u(x+h) = u(x) + \nabla u(x)\cdot h + \frac{1}{2}\sum_{i,j}\partial_{x_i x_j}u(x)\,h_i h_j + o(|h|^2)$，并在半径为 $r$ 的球面 $\partial B_r(x)$ 上取平均。由球面对称性，一次项 $h_i$ 与交叉项 $h_i h_j$（$i \ne j$）的球面平均均为 $0$，而每个 $h_i^2$ 的球面平均都相等、且之和为 $r^2$，故各为 $\frac{r^2}{d}$。于是
$$\frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS - u(x) = \frac{r^2}{2d}\Delta u(x) + o(r^2).$$
也就是说，**$\Delta u(x)$ 是“周围球面平均值减去中心值”的二阶主项**：
- $-\Delta u(x) = f(x) > 0$ 表示中心值高于周围平均（源项为正处隆起），这也与格林第一公式中 $-\Delta$ 为正算子的负号约定完全一致；
- $\Delta u = 0$ 在微观上意味着“中心值恰好等于周围平均”（稳态平衡），这直接预告了 §4.3 的平均值性质。

整个 4.1–4.5 节的所有定理、例子与技术细节，都由下面**四条自洽的主线**完整推演出来。

---

### 纲领一：全空间显式求解——对称性、点源叠加与基本解（§4.1）

**问题**：给定全空间 $\mathbb{R}^d$ 上的源项 $f$（先假设 $f \in C_c^2(\mathbb{R}^d)$），如何显式求出泊松方程 $-\Delta u = f$ 的解？

#### 1. 拉普拉斯算子的三大结构性质
- **线性性**：$-\Delta(\alpha u + \beta v) = \alpha(-\Delta u) + \beta(-\Delta v)$；
- **平移不变性**：因 $\Delta$ 是常系数微分算子，若 $-\Delta u(x) = f(x)$，则对任意常向量 $y \in \mathbb{R}^d$，$u_y(x) := u(x - y)$ 满足 $-\Delta_x u_y(x) = f(x - y)$；
- **旋转不变性**：对任意正交矩阵 $O \in O(d)$（$O^T O = I$），令 $v(x) := u(Ox)$。由链式法则 $\operatorname{Hess} v(x) = O^T(\operatorname{Hess} u)(Ox)O$，迹在正交相似下不变，故 $\Delta v(x) = (\Delta u)(Ox)$。

#### 2. 什么叫基本解？为什么一般源项的解恰好是卷积 $\Phi * f$？
- 类比有限维线性代数：解线性方程 $Lu = f$ 时，只需先求每个标准基 $e_j$ 对应的解 $Lu_j = e_j$，把任意右端项分解为 $f = \sum_j f_j e_j$，由线性性立刻得到解 $u = \sum_j f_j u_j$。
- 在连续空间 $\mathbb{R}^d$ 中，“集中在点 $y$ 处的标准基”是 **Dirac $\delta$ 分布** $\delta_y(x) = \delta(x-y)$（满足筛选性质 $\int_{\mathbb{R}^d}\varphi(y)\delta(x-y)\,dy = \varphi(x)$）。于是任意源项 $f$ 形式上可拆成各点 $y$ 处、强度为 $f(y)\,dy$ 的点源的连续叠加：
  $$f(x) = \int_{\mathbb{R}^d} f(y)\,\delta(x-y)\,dy.$$
- 于是只需先解原点处的单个单位点源方程，其解称为拉普拉斯算子的**基本解（fundamental solution）** $\Phi(x)$，形式上满足
  $$-\Delta\Phi = \delta_0 \quad (\text{于 }\mathbb{R}^d).$$
  其严格数学含义是：$\Phi$ 在 $\mathbb{R}^d \setminus \{0\}$ 上光滑调和（$\Delta\Phi = 0$），且围绕原点的任意球面上的负外法向通量恒为 $1$，即 $-\int_{\partial B_r(0)} \frac{\partial\Phi}{\partial\nu}\,dS = 1$（由格林第一公式 $u \equiv 1$ 特例，形式上有 $1 = \int_{B_r(0)}\delta_0 = \int_{B_r(0)}(-\Delta\Phi) = -\int_{\partial B_r(0)}\frac{\partial\Phi}{\partial\nu}\,dS$）。
- 一旦求出 $\Phi(x)$：由**平移不变性**，点 $y$ 处单位点源 $\delta(x-y)$ 的响应自动是 $\Phi(x-y)$；由**线性叠加**，把 $f(x) = \int_{\mathbb{R}^d} f(y)\delta(x-y)\,dy$ 中的 $\delta(x-y)$ 逐个换成 $\Phi(x-y)$，直接得到候选解
  $$u(x) = \int_{\mathbb{R}^d} \Phi(x-y)f(y)\,dy = (\Phi * f)(x).$$
  这就是为什么卷积 $\Phi * f$ 本质上就是“用点源响应做线性叠加”。

#### 3. 显式求出基本解 $\Phi$（两条路线）
- **路线 A：球对称 ODE（全维数 $d \ge 1$ 统一适用）**  
  点源 $\delta_0$ 绕原点旋转不变，结合 $\Delta$ 的旋转不变性，自然寻找径向解 $\Phi(x) = v(r)$（$r = |x| > 0$）。由链式法则直接求二阶偏导（引理 4.2）：
  $$\partial_{x_i} v = v'(r)\frac{x_i}{r}, \qquad \partial_{x_i}^2 v = v''(r)\frac{x_i^2}{r^2} + v'(r)\left(\frac{1}{r} - \frac{x_i^2}{r^3}\right),$$
  对 $i$ 求和得 $\Delta v = v''(r) + \frac{d-1}{r}v'(r) = 0$。两边乘 $r^{d-1}$ 化为 $(r^{d-1}v'(r))' = 0$，一次积分得 $v'(r) = a r^{1-d}$。  
  由通量归一化条件 $-\int_{\partial B_r(0)} v'(r)\,dS = -a r^{1-d}\cdot d\alpha_d r^{d-1} = 1$，确定 $a = -\frac{1}{d\alpha_d}$。
  - *为何基本解恰好在 $d = 2$ 分叉*：单位点源的总通量 $-1$ 必须均匀分摊到半径 $r$ 的球面积 $d\alpha_d r^{d-1}$ 上，迫使径向斜率统一为 $v'(r) = -\frac{1}{d\alpha_d}r^{1-d}$。积分回去时，$d \ne 2$ 统一得 $\frac{a}{2-d}r^{2-d}$（$d=1$ 线性发散，$d\ge 3$ 幂次衰减至 $0$），唯独 $d = 2$ 时 $r^{1-d} = r^{-1}$，积分恰好给出 $\log r$！舍去无影响的加性常数，即得全部维数的基本解：
    $$\Phi(x) = \begin{cases} -\dfrac{1}{2}|x|, & d = 1, \\[4pt] -\dfrac{1}{2\pi}\log|x|, & d = 2, \\[4pt] \dfrac{1}{d(d-2)\alpha_d}|x|^{2-d}, & d \ge 3, \end{cases} \qquad \text{且全维数统一有 } \nabla\Phi(x) = -\frac{1}{d\alpha_d}\frac{x}{|x|^d}.$$
- **路线 B：傅里叶变换（$d \ge 3$ 的启发）**  
  套用预备工具 6 的前两条性质，对 $-\Delta\Phi = \delta_0$ 取傅里叶变换得 $4\pi^2|\xi|^2\widehat{\Phi}(\xi) = 1$，故形式上 $\Phi(x) = \int_{\mathbb{R}^d}\frac{e^{2\pi i x\cdot\xi}}{4\pi^2|\xi|^2}\,d\xi$。球坐标下原点附近 $|\xi|^{-2}\cdot |\xi|^{d-1}d|\xi| = |\xi|^{d-3}d|\xi|$，故此积分仅在 $d \ge 3$ 时在原点局部可积。由预备工具 6 的旋转与缩放相容性（直接作代换 $\eta = O^T\xi$ 与 $\eta = \lambda\xi$）：
  $$\Phi(Ox) = \Phi(x), \qquad \Phi(\lambda x) = \int_{\mathbb{R}^d}\frac{e^{2\pi i x\cdot(\lambda\xi)}}{4\pi^2|\xi|^2}\,d\xi = \lambda^{2-d}\int_{\mathbb{R}^d}\frac{e^{2\pi i x\cdot\eta}}{4\pi^2|\eta|^2}\,d\eta = \lambda^{2-d}\Phi(x),$$
  直接锁定 $\Phi(x) = c_d|x|^{2-d}$，再用通量归一化定出 $c_d = \frac{1}{d(d-2)\alpha_d}$。

#### 4. 严格验证 $-\Delta(\Phi * f) = f$ 的核心技术（定理 4.1）
- **为什么不能直接把 $\Delta_x$ 移到积分号里的 $\Phi(x-y)$ 处？**  
  看奇点 $z = 0$ 附近的局部可积性（球坐标体积元 $d\alpha_d r^{d-1}\,dr$）：
  - $\Phi$ 与一阶导数 $\nabla\Phi$ 在原点都是**局部可积的**（$\int_{B_R}|\nabla\Phi(z)|\,dz = \int_0^R \frac{1}{d\alpha_d}r^{1-d}\cdot d\alpha_d r^{d-1}\,dr = R < \infty$）；
  - 但二阶导数 $|D^2\Phi(z)| \sim |z|^{-d}$，乘上体积元得 $r^{-1}\,dr$，在 $0$ 处对数发散、**不可积**！
  因此绝不能直接对积分号里的 $\Phi(x-y)$ 求二阶导（不仅积分发散无意义，若强行套用 $x\ne y$ 时 $\Delta_x\Phi(x-y)=0$ 还会错误算出 $0$）。
- **标准两步处理（每步原理在此全部说清）**：
  1. **换元把导数全部落在光滑的 $f$ 上**：写成 $u(x) = \int_{\mathbb{R}^d} \Phi(y)f(x-y)\,dy$。因 $\Phi \in L^1_{\mathrm{loc}}$ 而 $f \in C_c^2$，差商被可积函数一致控制，由控制收敛定理可将一、二阶导数合法地全部落在 $f$ 上，既证得 $u \in C^2(\mathbb{R}^d)$，又得
     $$\Delta u(x) = \int_{\mathbb{R}^d} \Phi(y)\Delta_x f(x-y)\,dy = \int_{\mathbb{R}^d} \Phi(y)\Delta_y f(x-y)\,dy.$$
  2. **挖球隔离奇点 + 格林第二公式把 $\Delta_y$ 搬回 $\Phi$ 上**：将积分拆为小球内 $B_\varepsilon(0)$ 与球外 $V_\varepsilon := B_R(0)\setminus\overline{B_\varepsilon(0)}$（取 $R$ 足够大使 $y \mapsto f(x-y)$ 在 $\partial B_R(0)$ 附近为零）：
     - **球内积分消失**：$\left|\int_{B_\varepsilon(0)}\Phi(y)\Delta_y f(x-y)\,dy\right| \le \|\Delta f\|_{L^\infty}\int_{B_\varepsilon(0)}|\Phi(y)|\,dy \to 0$（因为 $\Phi$ 在原点局部可积，由控制收敛定理 / 积分绝对连续性立得）；
     - **球外积分用格林第二公式**：因 $\Delta\Phi = 0$ 于 $V_\varepsilon$ 且 $\partial B_R$ 上 $f=0$，体积分彻底消去，只剩内边界 $\partial B_\varepsilon(0)$ 上的两项（注意 $V_\varepsilon$ 沿内边界 $\partial B_\varepsilon(0)$ 的**外法向 $\nu$ 指向小球内部**，即 $\nu(y) = -y/\varepsilon$）：
       $$\int_{V_\varepsilon}\Phi(y)\Delta_y f(x-y)\,dy = \int_{\partial B_\varepsilon(0)} \Phi(y)\frac{\partial_y f(x-y)}{\partial\nu}\,dS(y) - \int_{\partial B_\varepsilon(0)} f(x-y)\frac{\partial\Phi}{\partial\nu}(y)\,dS(y).$$
       第一项由 $\int_{\partial B_\varepsilon}|\Phi|\,dS = O(\varepsilon)$（$d=2$ 时 $O(\varepsilon|\log\varepsilon|)$）趋于 $0$；第二项中 $\frac{\partial\Phi}{\partial\nu}(y) = \nabla\Phi(y)\cdot(-y/\varepsilon) = +\frac{1}{d\alpha_d\varepsilon^{d-1}} = \frac{1}{|\partial B_\varepsilon(0)|}$，球面积 $\sim \varepsilon^{d-1}$ 与法向导数 $\sim \varepsilon^{1-d}$ 恰好抵消，使第二项正好是负的球面平均 $-\frac{1}{|\partial B_\varepsilon(0)|}\int_{\partial B_\varepsilon(0)} f(x-y)\,dS(y) \to -f(x)$！合并即得 $-\Delta u = f$。

#### 5. 物理例子：三维静电场与库仑定律
当 $d = 3$ 时 $\Phi(x) = \frac{1}{4\pi|x|}$。静电场的麦克斯韦方程 $\nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0},\ \nabla\times\vec{E} = 0$ 表明存在电势 $\varphi$ 使 $\vec{E} = -\nabla\varphi$，代入得泊松方程 $-\Delta\varphi = \frac{\rho}{\varepsilon_0}$。对原点处点电荷 $\rho(x) = q\delta_0(x)$，电势即三维基本解的倍数 $\varphi(x) = \frac{q}{4\pi\varepsilon_0|x|}$，取负梯度立得库仑定律 $\vec{E}(x) = \frac{q}{4\pi\varepsilon_0|x|^2}\frac{x}{|x|}$——平方反比律实质上是三维空间中 $|\nabla\Phi(x)| \propto |x|^{-2}$ 的几何结果。

---

### 纲领二：有界区域与特殊区域——格林函数、校正机制与反射法（§4.2）

**问题**：现在把全空间换成区域 $\Omega$（设 $d \ge 2$），要求解 Dirichlet 边值问题
$$-\Delta u = f \quad (\text{于 }\Omega), \qquad u = g \quad (\text{于 }\partial\Omega).$$
怎样把内点值 $u(x)$ 完全用已知数据 $(f, g)$ 表示出来？又怎样在半空间和球上把解显式算出来？

#### 1. 格林函数的自然引入与唯一定义
假设 $u \in C^2(\overline{\Omega})$ 是上述 Dirichlet 问题的解，固定内点 $x \in \Omega$。
回想纲领一的做法：为了把 $u$ 写成已知源项 $f = -\Delta u$ 的积分，我们把 $u$ 和某个核函数 $G(x, y)$（视作 $y$ 的函数）放进格林第二公式，把 $\Delta_y$ 从 $G$ 搬到 $u$ 上：
$$\int_\Omega u(y)(-\Delta_y G(x, y))\,dy = \int_\Omega G(x, y)\underbrace{(-\Delta u(y))}_{= f(y)}\,dy + \int_{\partial\Omega}\left(G(x, y)\underbrace{\frac{\partial u}{\partial\nu}(y)}_{\text{未知！}} - \underbrace{u(y)}_{= g(y)}\frac{\partial G}{\partial\nu_y}(x, y)\right)dS(y).$$
对照等式两边一目了然：为了让左边恰好“抠出”内点值 $u(x)$、同时让右边未知的边界法向导数项 $G(x, y)\frac{\partial u}{\partial\nu}(y)$ 自动消失，核函数 $G(x, y)$ 需要恰好满足两条条件：
1. $-\Delta_y G(x, y) = \delta_x(y)$（于 $\Omega$）；
2. $G(x, y) = 0$（于 $\partial\Omega$）。

**这就是区域 $\Omega$ 的格林函数（Green's function）的唯一定义**（全篇只采用这一定义；它在经典意义下的严格表述是：函数 $y \mapsto \Phi(y-x) - G(x,y)$ 可延拓为 $\Omega$ 内的调和函数 $\phi^x \in C^2(\Omega)\cap C(\overline{\Omega})$，且在 $\partial\Omega$ 上满足 $\phi^x(y) = \Phi(y-x)$）。

一旦有了格林函数 $G$，上式立刻给出 Dirichlet 问题解的**格林表示公式**：
$$u(x) = \int_\Omega G(x, y)f(y)\,dy + \int_{\partial\Omega} K(x, y)g(y)\,dS(y), \qquad K(x, y) := -\frac{\partial G}{\partial\nu_y}(x, y),$$
其中核函数 $K(x, y)$ 称为区域 $\Omega$ 的**泊松核（Poisson kernel）**。

#### 2. 格林函数的构造/分解方法与严格验证
- **如何构造格林函数（校正函数分解）**：基本解 $\Phi(y - x)$ 已经满足 $-\Delta_y\Phi(y-x) = \delta_x(y)$（已经具备在 $y = x$ 处所需的奇性），唯一不满足的是边界条件 $\Phi(y-x)|_{y\in\partial\Omega} \ne 0$。为了在不破坏内部 $-\Delta_y G = \delta_x$ 的前提下把边界值归零，只需找一个在 $\Omega$ 内调和（$\Delta_y\phi^x = 0$，不引入任何新奇点）、且在边界 $\partial\Omega$ 上恰与基本解相等（$\phi^x(y) = \Phi(y-x)$）的**校正函数（corrector function）** $\phi^x(y)$，再令
  $$G(x, y) = \Phi(y - x) - \phi^x(y).$$
- **严格推导表示公式（避免使用形式 $\delta$ 函数，把全部三项的变化写透明）**：
  1. 先对 $u(y)$ 与 $\Phi(y - x)$ 在挖掉小球 $B_\varepsilon(x)$ 的区域 $V_\varepsilon := \Omega \setminus \overline{B_\varepsilon(x)}$ 上套格林第二公式，令 $\varepsilon \to 0^+$。这里用到的极限与纲领一的定理 4.1 相同：左边体分因 $\Delta_y\Phi = 0$ 且 $\Phi \in L^1_{\mathrm{loc}}$ 收敛到 $\int_\Omega \Phi(y-x)(-\Delta u(y))\,dy$；内球面 $\partial B_\varepsilon(x)$（外法向指向球内 $\nu = -(y-x)/\varepsilon$）上，$\int_{\partial B_\varepsilon}\Phi\frac{\partial u}{\partial\nu}\,dS \to 0$，而 $\int_{\partial B_\varepsilon} u\frac{\partial\Phi}{\partial\nu_y}\,dS = \frac{1}{|\partial B_\varepsilon|}\int_{\partial B_\varepsilon} u\,dS \to +u(x)$。整理移项得（此式对一切 $u \in C^2(\overline{\Omega})$ 成立）：
     $$u(x) = \int_\Omega \Phi(y-x)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(\Phi(y-x)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial\Phi}{\partial\nu_y}(y-x)\right)dS(y).$$
  2. 再对 $u(y)$ 与域内无奇点的调和函数 $\phi^x(y)$ 直接在整个 $\Omega$ 上套格林第二公式（因 $\Delta_y\phi^x = 0$，左边不再出现 $u(x)$，直接为 $0$）：
     $$0 = \int_\Omega \phi^x(y)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(\phi^x(y)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial\phi^x}{\partial\nu_y}(y)\right)dS(y).$$
  3. **将两式逐项相减**：上述三项里的 $\Phi(y-x)$ 全部同时变成了 $G(x,y) = \Phi(y-x) - \phi^x(y)$：
     $$u(x) = \int_\Omega G(x,y)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(G(x,y)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial G}{\partial\nu_y}(x,y)\right)dS(y).$$
     此时由于 $G|_{\partial\Omega} = 0$，未知项 $G(x,y)\frac{\partial u}{\partial\nu}(y)$ 彻底消去，代入 $-\Delta u = f$ 与 $u|_{\partial\Omega} = g$ 即严格证得格林表示公式！

#### 3. 格林函数的对称性：$G(x, y) = G(y, x)$（定理 4.5）
- **直观原因**：由格林第二公式，零边值下的 $-\Delta$ 是对称算子，因此它的“逆算子核” $G(x, y)$ 自然对称（点 $x$ 处单位点源在 $y$ 处产生的响应等于点 $y$ 处单位点源在 $x$ 处产生的响应）。
- **严格证法**：固定 $x \ne y \in \Omega$，令 $v(z) = G(x, z),\ w(z) = G(y, z)$，在挖去两个不相交小球的区域 $\Omega \setminus (\overline{B_\varepsilon(x)} \cup \overline{B_\varepsilon(y)})$ 上对 $v, w$ 套格林第二公式。域内 $\Delta v = \Delta w = 0$ 消去体分，外边界 $\partial\Omega$ 上 $v = w = 0$ 消去外边界项；两个内球面 $\partial B_\varepsilon(x)$ 与 $\partial B_\varepsilon(y)$ 按上面完全相同的球面平均极限分别抠出 $+w(x)$ 与 $-v(y)$，从而 $w(x) - v(y) = 0$，即 $G(y, x) = G(x, y)$。

#### 4. 在特殊区域上显式构造校正函数：反射法与反演法
对一般区域，求校正函数 $\phi^x$ 本身就要解拉普拉斯方程；但在几何对称的区域上，核心想法是**把奇点 $x \in \Omega$ 反射到区域外的镜像点 $\overline{x} \notin \overline{\Omega}$**——既然 $\overline{x}$ 在区域外，$y \mapsto \Phi(y - \overline{x})$ 在 $\Omega$ 内自动调和无奇点，只要调整缩放因子使它在边界 $\partial\Omega$ 上与 $\Phi(y - x)$ 相等即可！
- **半空间 $\Omega = \mathbb{R}^d_+ = \{(x_1, \widetilde{x}) : x_1 > 0\}$**：取镜像点 $\overline{x} = (-x_1, \widetilde{x})$。对任意 $y \in \partial\mathbb{R}^d_+ = \{y_1 = 0\}$，天然有 $|y - x| = |y - \overline{x}|$，故直接取 $\phi^x(y) = \Phi(y - \overline{x})$、$G(x, y) = \Phi(y - x) - \Phi(y - \overline{x})$。在 $\{y_1 = 0\}$ 上外法向 $\nu = (-1, 0, \dots, 0)$，由统一梯度公式算得 $-\frac{\partial G}{\partial\nu_y} = \partial_{y_1} G|_{y_1=0}$，即**半空间泊松核**：
  $$K(x, \widetilde{y}) = \frac{2x_1}{d\alpha_d}\frac{1}{\bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{d/2}} \qquad (x \in \mathbb{R}^d_+,\ \widetilde{y} \in \mathbb{R}^{d-1})$$
  （$d = 2$ 时即复分析中的半平面泊松核 $\frac{1}{\pi}\frac{x_1}{x_1^2 + (x_2 - y_2)^2}$）。
- **球 $\Omega = B_R(0)$**：对 $x \in B_R(0)\setminus\{0\}$，取球面反演点 $\overline{x} = \frac{R^2}{|x|^2}x \notin \overline{B_R(0)}$。利用**引理 4.3（阿波罗尼斯球/圆）**——对任意 $|y| = R$，直接展开平方（利用 $|y|^2 = R^2,\ \frac{|x|^2}{R^2}\overline{x} = x,\ \frac{|x|^2}{R^2}|\overline{x}|^2 = R^2$）：
  $$|y - x|^2 - \frac{|x|^2}{R^2}|y - \overline{x}|^2 = \left(1 - \frac{|x|^2}{R^2}\right)R^2 + |x|^2 - R^2 - 2y\cdot(x - x) = 0,$$
  即 $|y - x| = \frac{|x|}{R}|y - \overline{x}|$！于是取 $\phi^x(y) = \Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right)$（无论 $d=2$ 还是 $d\ge 3$ 均在 $B_R(0)$ 内调和，$x = 0$ 时直接取常数 $\phi^0(y) = \Phi(R)$），得 $G(x, y) = \Phi(y - x) - \phi^x(y)$。在 $|y| = R$ 上外法向 $\nu = y/R$，代入统一梯度公式算得**球的泊松核**（对 $x = 0$ 亦吻合）：
  $$K(x, y) = \frac{R^2 - |x|^2}{d\alpha_d R |x - y|^d} \qquad (x \in B_R(0),\ y \in \partial B_R(0)).$$

#### 5. 为什么必须反向验证泊松公式？以及逼近恒等元框架（命题 4.4 与球泊松定理）
前面的格林表示推导只证明了**必要性**（“如果光滑解存在，它必由此公式给出”），并未证明公式反过来真的给出解；况且半空间无界，有界域格林公式根本不能直接套用。因此对 $u(x) = \int_{\partial\Omega} K(x, y)g(y)\,dS(y)$（$g$ 连续，半空间时还要求 $g$ 有界），必须直接验证它是真解：
- **泊松核的直观角色（边界数据的加权平均）**：由于 $G(x, y)$ 在 $y = x$ 处趋于 $+\infty$、在边界 $\partial\Omega$ 上降为 $0$，靠近边界时沿外法向下降，故 $K(x, y) = -\frac{\partial G}{\partial\nu_y} > 0$；对常值边值 $g \equiv 1$ 显然解为 $u \equiv 1$，故泊松核必满足归一化 $\int_{\partial\Omega} K(x, y)\,dS(y) = 1$。因此 $u(x)$ 就是边界值 $g$ 的加权平均（立即有 $\|u\|_{L^\infty} \le \|g\|_{L^\infty}$）；而当 $x$ 趋近边界点 $y_0$ 时，权重全部集中到 $y_0$ 附近（逼近恒等元），从而恢复边界值 $g(y_0)$。
- **三步严格验证**：
  1. *内部光滑调和*：对固定边界点 $y$，$x \mapsto K(x, y)$ 在域内光滑调和（半空间上各阶导数有一致可积控制），在积分号下求导即得 $u \in C^\infty(\Omega)$ 且 $\Delta u = 0$；
  2. *归一化 $\int_{\partial\Omega} K = 1$*：球上直接对 $u \equiv 1$ 用格林表示公式即得；半空间上在有界半圆球 $B_R(0) \cap \mathbb{R}^d_+$ 上对 $u \equiv 1$ 与半空间 $G$ 用格林第二公式，令 $R \to \infty$——在半球面 $S_R^+$ 上对 $\nabla_y\Phi(y-z)$ 在 $x, \overline{x}$ 间用中值定理，由 $|D^2\Phi(w)| \le C|w|^{-d}$ 得 $|\nabla_y G(x, y)| \le C|x - \overline{x}|R^{-d}$，乘以半球面积 $O(R^{d-1})$ 得误差 $O(R^{-1}) \to 0$，即证积分为 $1$；
  3. *边界极限 $\lim_{x\to y_0} u(x) = g(y_0)$*：利用 $\int K = 1$ 写成 $u(x) - g(y_0) = \int_{\partial\Omega} K(x, y)(g(y) - g(y_0))\,dS(y)$，按 $|y - y_0| < \delta$ 与 $|y - y_0| \ge \delta$ 拆分——近处由 $g$ 连续控为 $\varepsilon$；远处当 $x$ 足够接近 $y_0$ 时分母 $|x-y|$ 有正下界，而泊松核分子（$x_1$ 或 $R^2 - |x|^2$）趋于 $0$，尾部积分消失。
- **半空间唯一性的必要条件**：去掉有界性时半空间解不唯一（例如 $\widetilde{u}(x) = u(x) + k x_1$ 与 $u$ 同解同边值）；有界解的唯一性因半空间无界不能直接套有界域最大值原理，将用纲领三的 Schwarz 奇反射 + Liouville 定理证完。

---

### 纲领三：不依赖显式解的内部结构——平均值性质导出调和函数的全部刚性（§4.3）

**问题**：一般区域上写不出格林函数；不靠任何显式公式，仅从 $\Delta u = 0$ 出发，能推出调和函数哪些本质性质？

#### 1. 核心总开关：平均值性质及其逆命题（定理 4.6）
开头由二阶泰勒展开已经看到：$\Delta u = 0$ 在微观上就是“中心值等于周围球面平均”。现在把这个微观事实严格放大到任意有限球 $\overline{B_r(x)} \subset \Omega$：
- 固定球心 $x$，考察球面平均函数 $\phi(r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u(y)\,dS(y)$。直接对 $r$ 求导不方便因为积分区域依赖 $r$，所以先作换元 $y = x + r\omega$ 拉回到固定的单位球面 $\partial B_1(0)$：
  $$\phi(r) = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} u(x + r\omega)\,dS(\omega).$$
  对 $r$ 求导，链式法则恰好配出法向导数 $\nabla u(x+r\omega)\cdot\omega$，套一次散度定理（注意对 $\omega$ 求散度时链式法则多出一个因子 $r$）：
  $$\phi'(r) = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} \nabla u(x+r\omega)\cdot\omega\,dS(\omega) = \frac{r}{d\alpha_d}\int_{B_1(0)}\Delta u(x+r\omega)\,d\omega = \frac{r}{d|B_r(x)|}\int_{B_r(x)}\Delta u(y)\,dy.$$
- 这一条恒等式双向打通：
  - 若 $\Delta u = 0$，则 $\phi'(r) \equiv 0$，故 $\phi(r)$ 为常数，令 $r \to 0^+$ 由连续性得 $\phi(r) = u(x)$；再按球坐标对半径 $s \in [0, r]$ 积分，立得实心球平均 $\frac{1}{|B_r(x)|}\int_{B_r(x)} u\,dy = u(x)$。
  - 反过来，若 $u \in C^2(\Omega)$ 满足球面平均值性质，反设某点 $\Delta u(x) > 0$，则由连续性在充分小球 $B_r(x)$ 上 $\Delta u > 0$，上式给出 $\phi'(r) > 0$，与 $\phi$ 为常数矛盾！

#### 2. 由平均值性质自然长出的五条核心刚性

1. **自动光滑性：仅需连续 + 平均值性质 $\implies u \in C^\infty(\Omega)$ 且调和（命题 4.7）**  
   - *核心想法（怎样不假定 $u$ 可导，却凭空证明它无穷次可微？）*：把 $u$ 和一个光滑紧支集函数 $\psi \in C_c^\infty(B_\varepsilon(0))$ 做卷积，利用卷积换元写成
     $$(u * \psi)(x) = \int_{B_\varepsilon(0)} u(x - y)\psi(y)\,dy = \int_\Omega u(z)\psi(x - z)\,dz.$$
     在第二个积分里，变量 $x$ 只出现在无穷次可微的 $\psi(x-z)$ 中，求任意阶偏导都可以直接移到 $\psi$ 上，所以无论 $u$ 多粗糙（只要连续），**$u * \psi$ 都自动是 $C^\infty$ 函数**（这就是分析中用光滑核做局部加权平均——即**磨光**——的机制）。
   - *如何让这个光滑平均恰好等于 $u(x)$ 本身？* 只要把光滑核专门取成**径向对称**且总积分为 $1$ 的函数 $\eta_\varepsilon(y) = \widetilde{\eta}_\varepsilon(|y|) \in C_c^\infty(B_\varepsilon(0))$（具体可由标准光滑凸包 $\eta(y) = c\exp\!\left(\frac{1}{|y|^2 - 1}\right)$（$|y|<1$）、$|y|\ge 1$ 取 $0$，缩放 $\eta_\varepsilon(y) = \varepsilon^{-d}\eta(y/\varepsilon)$ 显式构造）。在球坐标下把卷积拆成同心球面积分，每层球面平均都被 $u$ 的平均值性质直接换回 $u(x)$：
     $$(u * \eta_\varepsilon)(x) = \int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)\left(\int_{\partial B_r(x)} u(z)\,dS(z)\right)dr = u(x)\int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)|\partial B_r(0)|\,dr = u(x)\int_{B_\varepsilon(0)}\eta_\varepsilon(y)\,dy = u(x).$$
     既然 $u$ 在 $\Omega_\varepsilon := \{x\in\Omega:\operatorname{dist}(x,\partial\Omega)>\varepsilon\}$ 上**严格等于**光滑函数 $u * \eta_\varepsilon$，而 $\varepsilon > 0$ 任意小，故 $u \in C^\infty(\Omega)$；再由定理 4.6 逆命题即知 $u$ 调和！

2. **强/弱最大值原理与有界域唯一性（定理 4.8、定理 4.9、注 4.3）**  
   - 设 $u$ 在有界域 $\Omega$ 调和且在 $\overline{\Omega}$ 连续，记 $M := \max_{\overline{\Omega}} u$。若在内点 $x_0 \in \Omega$ 达到最大值 $u(x_0) = M$，考虑集合 $A := \{x \in \Omega : u(x) = M\}$：
     - $A$ 在 $\Omega$ 中**相对闭**（连续函数对单点集 $\{M\}$ 的原像）；
     - $A$ 在 $\Omega$ 中**开**：对任意 $x \in A$ 与 $\overline{B_r(x)} \subset \Omega$，由实心球平均值性质 $M = u(x) = \frac{1}{|B_r(x)|}\int_{B_r(x)} u(y)\,dy \le M$；只要球内有任意一点 $u(y) < M$，由连续性它在一个小邻域内严格小于 $M$，积分平均就会严格小于 $M$，矛盾！故 $B_r(x) \subset A$。
     - 若 $\Omega$ 连通，既开又闭的非空子集只能是整个 $\Omega$，故 $u \equiv M$（**强最大值原理**）。
   - 由此立推**弱最大值原理** $\max_{\overline{\Omega}} u = \max_{\partial\Omega} u$（即使 $\Omega$ 不连通，若最大值在内点 $x_0$ 达到，在 $x_0$ 所在连通分支上用强最大值原理即知该分支边界上也取到 $M$）。对同一边值问题两解之差 $\pm(u_1 - u_2)$ 应用弱最大值原理，立刻得**有界域泊松方程解的唯一性**（定理 4.9）。

3. **各阶导数的局部估计（定理 4.12）与四条核心推论**  
   - **如何只用 $L^1$ 范数就控住任意高阶导数？**  
     1. *一阶降阶步*：对任意调和函数 $v$，其偏导数 $\partial_{x_j} v$ 依然调和。对 $\partial_{x_j} v$ 用实心球平均值性质，再对向量场 $F = v e_j$ 用散度定理把导数搬到球面边界上：
        $$|\partial_{x_j} v(x_0)| = \frac{1}{|B_s(x_0)|}\left|\int_{B_s(x_0)}\partial_{x_j} v\,dx\right| = \frac{1}{|B_s(x_0)|}\left|\int_{\partial B_s(x_0)} v\,\nu_j\,dS\right| \le \frac{|\partial B_s|}{|B_s|}\|v\|_{L^\infty(\partial B_s)} = \frac{d}{s}\|v\|_{L^\infty(\partial B_s(x_0))}.$$
        每降一阶导数，只需付出半径因子 $\frac{d}{s}$ 的代价！
     2. *$k = 1$ 与一般 $k$ 阶的同心薄壳归纳*：对 $k = 1$，先在 $B_{r/2}(x_0)$ 用上式，再对每个球面点 $x \in \partial B_{r/2}(x_0)$ 利用 $B_{r/2}(x) \subset B_r(x_0)$ 用 $0$ 阶平均值把 $\|u\|_{L^\infty}$ 换成 $\frac{2^d}{\alpha_d r^d}\|u\|_{L^1(B_r(x_0))}$。对一般 $k$ 阶导数 $D^\alpha u = \partial_{x_j} D^\beta u$，把总半径 $r$ 拆成外壳厚 $s$ 和内核半径 $r - s$，得到分母 $s(r-s)^{d+k-1}$；取最优近似切分 **$s = r/k$**（相当于把球切成 $k$ 层等厚薄壳逐层降阶），每层贡献因子 $\sim \frac{dk}{r}$，归纳即得精确界：
        $$|D^\alpha u(x_0)| \le \frac{c_k}{r^{d+k}}\|u\|_{L^1(B_r(x_0))}, \qquad c_0 = \frac{1}{\alpha_d},\quad c_k = \frac{(2^{d+1}dk)^k}{\alpha_d}.$$
   - **由该估计直接流出的四条重要推论**：
     1. *调和函数的实解析性*：把该估计一致地套在邻域 $B_r(x_0)$ 上（$r = \frac{1}{4}\operatorname{dist}(x_0, \partial\Omega)$，使 $B_r(x) \subset B_{2r}(x_0)$）。其中最危险的增长因子是 $k^k$，而两条初等不等式——由 $e^k = \sum_{m\ge 0}\frac{k^m}{m!} > \frac{k^k}{k!}$ 得 **$k^k < e^k k!$**，以及由多项式定理 $d^k = (1+\cdots+1)^k = \sum_{|\alpha|=k}\frac{k!}{\alpha!}$ 得 **$k! \le d^k \alpha!$**——恰好把 $k^k$ 压成 $(de)^k\alpha!$，彻底抵消 Taylor 展开分母里的 $\alpha!$！由此不仅证得 Taylor 级数收敛，更直接证明 **Lagrange 余项 $R_N(x) = \sum_{|\alpha|=N}\frac{D^\alpha u(x_0+\theta(x-x_0))}{\alpha!}(x-x_0)^\alpha \to 0$**（注意：仅证级数收敛不足以证解析，必须证余项趋于 $0$）。
     2. *Liouville 定理（定理 4.13）*：对全空间有界调和函数取 $k = 1$，因 $\|u\|_{L^1(B_r)} \le \alpha_d r^d \|u\|_{L^\infty}$，得 $|\nabla u(x_0)| \le \frac{C\|u\|_{L^\infty}}{r} \to 0$（$r \to \infty$），故 $\nabla u \equiv 0$，$u$ 必为常数。
     3. *补证半空间有界调和解唯一性（命题 4.4(3)，Schwarz 奇反射法）*：设两解之差 $w$ 在 $\mathbb{R}^d_+$ 调和有界且 $w(0, \widetilde{x}) = 0$。作关于 $\{x_1 = 0\}$ 的奇延拓 $\widetilde{w}$ 到全空间 $\mathbb{R}^d$（显然有界且在 $\{x_1 \ne 0\}$ 调和）。为证跨过 $\{x_1 = 0\}$ 依然调和，任取边界点 $x_0 = (0, \widetilde{x}_0)$ 与球 $B_r(x_0)$，用球泊松公式以 $\widetilde{w}|_{\partial B_r(x_0)}$ 造调和函数 $v$：因边值奇对称且球泊松核关于 $x_1 \mapsto -x_1$ 对称，$v$ 也为奇函数故在 $\{x_1 = 0\}$ 上取 $0$；于是在有界半圆球 $B_r^+(x_0)$ 上 $v$ 与 $w$ 边界值全同，由有界域唯一性（定理 4.9）得 $v \equiv w$，再由奇对称得 $v \equiv \widetilde{w}$ 于整球。故 $\widetilde{w}$ 全空间调和有界，由 Liouville 定理得 $\widetilde{w} \equiv 0$！
     4. *全空间 $-\Delta u = f$ 有界解刻画（命题 4.14）*：当 $d \ge 3$ 且 $f \in C_c^2$ 时，$\Phi(x) = c_d|x|^{2-d} \to 0$ 保证特解 $\Phi * f$ 有界，任意两有界解之差全空间调和有界故为常数，即全部有界解恰为 $\Phi * f + c$。（对比：$d = 2$ 时 $\Phi(x) = -\frac{1}{2\pi}\log|x|$ 在无穷远发散，若 $\int f \ne 0$ 则 $\Phi * f$ 无界。）

4. **Harnack 不等式（定理 4.15：非负调和函数在紧连通子集上取值彼此可比）**  
   - *核心机制*：只要 $u \ge 0$，扩大积分区域积分绝不会变小！设 $r = \frac{1}{4}\operatorname{dist}(V, \partial\Omega)$，若两点 $p, q$ 距边界超过 $2r$ 且 $|p - q| \le r$，就有包含关系 $B_r(q) \subset B_{2r}(p) \subset \Omega$，由实心球平均值性质直接得体积比估计
     $$u(p) = \frac{1}{\alpha_d(2r)^d}\int_{B_{2r}(p)} u\,dz \ge \frac{1}{2^d\alpha_d r^d}\int_{B_r(q)} u\,dz = 2^{-d} u(q).$$
   - 对紧连通子集 $V \Subset \Omega$，用有限个半径 $r/2$ 的开球覆盖 $\overline{V}$；由 $V$ 连通，覆盖球构成连通邻接图（否则可把 $V$ 拆成两个非空不交开集），任意 $x, y \in V$ 间至多经过 $N$ 步邻近跳转，即得 $\sup_V u \le 2^{dN}\inf_V u$（常数与具体函数 $u$ 无关）。

5. **横向对比：热方程的平均值公式（定理 4.11）**  
   拉普拉斯平均值用的球面 $\partial B_r(x)$ 恰好是基本解 $\Phi(x - y)$ 的等值面。热方程 $u_t = \Delta u$ 类比地取**热核** $G(t, x) = (4\pi t)^{-d/2}\exp(-|x|^2/(4t))$ 的等值面，定义完全落在过去时间 $s \le t$ 内的时空**热球**
   $$E(t, x; r) := \left\{(s, y) \in \mathbb{R}^{d+1} : s \le t,\ G(t-s, x-y) \ge \frac{1}{r^d}\right\},$$
   有平均值公式 $u(t, x) = \frac{1}{4r^d}\iint_{E(t, x; r)} u(s, y)\frac{|x - y|^2}{(t - s)^2}\,dy\,ds$（仅依赖 $s \le t$ 体现因果性）。其证明骨架与定理 4.6 同源：作抛物缩放 $(s, y) \mapsto (r^2 s, r y)$ 后对 $r$ 求导，引入在边界 $\partial E$ 上为零的辅助函数分部积分证得 $\phi'(r) = 0$。

---

### 纲领四：脱离显式解与平均值性质的普适稳定性工具——$L^2$ 能量法与 $L^\infty$ 屏障法（§4.4–4.5）

**问题**：当方程加入非负零阶项变为 $Lu := -\Delta u + c(x)u = f$（$c \ge 0$）时，基本解与平均值性质均不再成立。如何不依赖显式解，直接建立解对数据 $(f, g)$ 的先验估计（从而立得唯一性与连续依赖性）？

#### 1. 积分路线：$L^2$ 能量方法与 Poincaré 不等式（§4.4，命题 4.16）
- 对齐次边值问题 $-\Delta u + cu = f$（于 $\Omega$）、$u = 0$（于 $\partial\Omega$），两边乘以 $u$ 积分并套格林第一公式（边界项因 $u|_{\partial\Omega}=0$ 消失），得**能量等式**：
  $$\int_\Omega |\nabla u|^2\,dx + \int_\Omega c(x)|u|^2\,dx = \int_\Omega f u\,dx.$$
- 对右端用带参数 Cauchy–Young 不等式拆成 $\frac{1}{2\varepsilon}\int f^2 + \frac{\varepsilon}{2}\int u^2$。此时唯一的问题是：**如何把右端冒出的 $\frac{\varepsilon}{2}\int u^2$ 吸收回左端？**
  - **情形 A（$c(x) \ge c_0 > 0$，无需区域有界）**：左端本来就有 $c_0\int u^2$，直接取 $\varepsilon = c_0$ 移项吸收，立得 $\int_\Omega |\nabla u|^2 + \frac{c_0}{2}\int_\Omega |u|^2 \le \frac{1}{2c_0}\int_\Omega f^2$。
  - **情形 B（仅有 $c \ge 0$，但区域 $\Omega$ 有界）**：左端只剩梯度能量 $\int_\Omega |\nabla u|^2$，需要用梯度控制函数本身——即 **Poincaré 不等式** $\int_\Omega |u|^2 \le L^2\int_\Omega |\nabla u|^2$（$\Omega$ 落在宽 $L$ 的条带 $[0, L]\times\mathbb{R}^{d-1}$ 内）。
    - *直观与 3 行自证*：既然 $\Omega$ 有界且 $u$ 在边界上为 $0$，从域内任意点 $(x_1, \widetilde{x})$ 沿 $x_1$ 轴向左走到首次碰壁点 $(a, \widetilde{x}) \in \partial\Omega$，路程不超过 $L$，函数值完全受限于该线段上导数的累积：由微积分基本定理与 Cauchy–Schwarz，
      $$|u(x_1, \widetilde{x})|^2 = \left|\int_a^{x_1}\partial_{x_1} u(s, \widetilde{x})\,ds\right|^2 \le (x_1 - a)\int_a^{x_1}|\partial_{x_1} u|^2\,ds \le L\int_{\{s:(s,\widetilde{x})\in\Omega\}}|\nabla u|^2\,ds,$$
      对 $x_1$ 积分再乘出因子 $L$、再对 $\widetilde{x}$ 积分即证！（这也解释了为何无界域不能省 $c \ge c_0 > 0$：无界域上函数可以极其平缓地爬升到很大高度，梯度几乎为 $0$ 但 $\int u^2$ 很大。）
    - 代入能量不等式并取 $\varepsilon = 1/L^2$ 移项吸收，立得 $\|u\|_{L^2}^2 + \|\nabla u\|_{L^2}^2 \le C\|f\|_{L^2}^2$。

#### 2. 逐点路线：$L^\infty$ 弱最大值原理、比较原理与屏障函数（§4.5，命题 4.10 / 引理 4.19、引理 4.18、定理 4.17）
- **含零阶项算子的弱最大值原理（合并原讲义重复的命题 4.10 与引理 4.19）**：设 $Lu = -\Delta u + cu \le 0$ 于有界域 $\Omega$（$c \ge 0$），则 $\max_{\overline{\Omega}} u \le \max_{\partial\Omega} u^+$。
  - *严格次解 $Lu < 0$*：纯靠多元微积分二阶极值条件——若在内点 $x_0 \in \Omega$ 取到正最大值 $u(x_0) > 0$，则该点曲面向上凸，$\operatorname{Hess} u(x_0)$ 半负定（各二阶纯偏导 $\partial_{x_i}^2 u(x_0) \le 0$），故 $-\Delta u(x_0) \ge 0$；又 $c(x_0)u(x_0) \ge 0$，两项同号相加得 $Lu(x_0) \ge 0$，与 $Lu < 0$ 矛盾！
  - *一般次解 $Lu \le 0$ 的扰动归约（避开常见符号陷阱）*：需加微小扰动变为严格次解再令 $\varepsilon \to 0^+$。注意不能用 $u - \varepsilon|x|^2$（因 $-\Delta(-\varepsilon|x|^2) = +2d\varepsilon > 0$ 符号反了），也不能直接用 $u + \varepsilon|x|^2$（因 $+c\varepsilon|x|^2$ 在 $c$ 大时会抵消 $-2d\varepsilon$）。两种正确做法：
    1. 限制到开集 $V = \{x \in \Omega : u(x) > 0\}$ 上丢掉非负项 $cu$ 归约到 $-\Delta u \le 0$，再用 $u + \varepsilon|x|^2$；
    2. 构造同时满足 $-\Delta w < 0$ 与 $w \le 0$ 的非正指数扰动 $u_\varepsilon = u + \varepsilon(e^{x_1} - M)$（取 $M$ 足够大使 $e^{x_1} - M \le 0$），则 $Lu_\varepsilon = Lu - \varepsilon e^{x_1} + c\varepsilon(e^{x_1} - M) < 0$。
- **比较原理（引理 4.18）与屏障函数（定理 4.17）**：对 $w = u - v$ 用弱最大值原理立得比较原理（$Lu \le Lv$ 且边界 $u \le v \implies \overline{\Omega}$ 上 $u \le v$）。要对 $-\Delta u + cu = f$、$u|_{\partial\Omega} = g$ 证 $\max_{\overline{\Omega}}|u| \le C(\sup_\Omega|f| + \max_{\partial\Omega}|g|)$，核心想法是**构造一个“屋顶函数（屏障函数）” $w \ge 0$**：只要它在边界上垫得比数据高（$w|_{\partial\Omega} \ge G := \max_{\partial\Omega}|g|$）且在区域内弯曲得比解更陡（$Lw \ge F := \sup_\Omega|f|$），比较原理就强迫 $-w \le u \le w$！
  - 平移使 $\Omega \subset [-L, L] \times \mathbb{R}^{d-1}$，直接取**二次抛物面屋顶** $w(x) = G + \frac{F}{2}(L^2 - x_1^2)$：在 $\overline{\Omega}$ 上 $w \ge G \ge 0$，且 $Lw = F + cw \ge F$，一步给出紧估计 $\max_{\overline{\Omega}}|u| \le G + \frac{L^2}{2}F$。（注：若算子再加入一阶漂移项 $b(x)\cdot\nabla u$，二次函数的一阶导数可能抵消曲率项，此时改用指数屏障 $G + F(M - \lambda e^{\mu x_1})$ 即可；原讲义对无一阶项情形用指数屏障得到较松常数 $e^{2L}$。）

---

# 4.1 基本解与全空间泊松方程

## 4.1.1 傅里叶变换法（$d \ge 3$ 的启发式推导）

对形式方程 $-\Delta\Phi = \delta_0$ 取傅里叶变换得 $4\pi^2|\xi|^2\widehat{\Phi}(\xi) = 1$，形式逆变换为
$$\Phi(x) = \left(\frac{1}{4\pi^2|\xi|^2}\right)^\vee = \int_{\mathbb{R}^d} \frac{e^{2\pi i x\cdot\xi}}{4\pi^2|\xi|^2}\,d\xi. \tag{4.1}$$
因原点附近被积函数在球坐标下为 $|\xi|^{d-3}d|\xi|$，该积分仅在 $d \ge 3$ 时于原点局部可积。对 $O \in O(d)$ 作代换 $\eta = O^T\xi$ 得 $\Phi(Ox) = \Phi(x)$（径向对称）；对 $\lambda > 0$ 作代换 $\eta = \lambda\xi$ 得 $\Phi(\lambda x) = \lambda^{2-d}\Phi(x)$，故 $\Phi(x) = c_d|x|^{2-d}$。由通量归一化条件（预备工具 2 中 $u \equiv 1$ 特例）：
$$1 = \int_{B_r(0)}(-\Delta\Phi)\,dx = -\int_{\partial B_r(0)}\frac{\partial\Phi}{\partial\nu}\,dS = (d-2)c_d r^{1-d}\cdot d\alpha_d r^{d-1} \implies c_d = \frac{1}{d(d-2)\alpha_d}.$$

## 4.1.2 球对称性论证（统一处理全部维数 $d \ge 1$）

**引理 4.2（径向函数的拉普拉斯算子）**：设 $u(x) = v(r)$（$r = |x| > 0$），$v \in C^2(0, \infty)$。则
$$\Delta u(x) = v''(r) + \frac{d-1}{r}v'(r).$$

**证明**：由 $\partial_{x_i} r = \frac{x_i}{r}$ 与链式法则，$\partial_{x_i} u = v'(r)\frac{x_i}{r}$，$\partial_{x_i}^2 u = v''(r)\frac{x_i^2}{r^2} + v'(r)\left(\frac{1}{r} - \frac{x_i^2}{r^3}\right)$；对 $i = 1, \dots, d$ 求和并利用 $\sum x_i^2 = r^2$ 即证。$\square$

在 $r > 0$ 上解 $\Delta\Phi = 0$，即 $v''(r) + \frac{d-1}{r}v'(r) = 0 \iff (r^{d-1}v'(r))' = 0 \implies v'(r) = a r^{1-d}$。由归一化条件 $\int_{\partial B_r(0)}\frac{\partial\Phi}{\partial\nu}\,dS = d\alpha_d a = -1$（$d=1$ 时 $\alpha_1 = 2$，$\partial B_r(0) = \{-r, r\}$ 上外法向导数之和为 $2a$），得 $a = -\frac{1}{d\alpha_d}$。积分一次并舍去加性常数，得全维数基本解与统一梯度公式：
$$\Phi(x) := \begin{cases}
-\dfrac{1}{2}|x|, & d = 1, \\[6pt]
-\dfrac{1}{2\pi}\log|x|, & d = 2, \\[6pt]
\dfrac{1}{d(d-2)\alpha_d}|x|^{2-d}, & d \ge 3,
\end{cases} \qquad \nabla\Phi(x) = -\frac{1}{d\alpha_d}\frac{x}{|x|^d} \qquad (x \ne 0). \tag{4.2}$$
由此可见 $\Phi, \nabla\Phi \in L^1_{\mathrm{loc}}(\mathbb{R}^d)$（$\int_{B_R}|\nabla\Phi(z)|\,dz = \int_0^R \frac{1}{d\alpha_d}r^{1-d}\cdot d\alpha_d r^{d-1}\,dr = R < \infty$），而 $|D^2\Phi(z)| \le C|z|^{-d}$ 在原点不可积。

## 4.1.3 严格验证：求解全空间泊松方程

**定理 4.1（求解全空间泊松方程，涵盖全部维数 $d \ge 1$）**：设 $f \in C_c^2(\mathbb{R}^d)$，定义 $u(x) := (\Phi * f)(x) = \int_{\mathbb{R}^d}\Phi(y)f(x-y)\,dy$（$d \ge 3$ 时即 $u(x) = \frac{1}{d(d-2)\alpha_d}\int_{\mathbb{R}^d}\frac{f(y)}{|x-y|^{d-2}}\,dy$）。则 $u \in C^2(\mathbb{R}^d)$，且在 $\mathbb{R}^d$ 上满足 $-\Delta u = f$。

**证明**：
1. **$u \in C^2(\mathbb{R}^d)$**：因 $\Phi \in L^1_{\mathrm{loc}}(\mathbb{R}^d)$ 且 $f \in C_c^2(\mathbb{R}^d)$，差商在一致有界球内一致收敛，由控制收敛定理可将一、二阶偏导全部移至 $f$ 上，得 $\partial_{x_i x_j}u(x) = \int_{\mathbb{R}^d}\Phi(y)\partial_{x_i x_j}f(x-y)\,dy$，关于 $x$ 连续，故 $u \in C^2(\mathbb{R}^d)$。
2. **计算 $\Delta u(x)$**：固定 $x \in \mathbb{R}^d$ 与 $\varepsilon > 0$，取充分大的 $R$ 使 $y \mapsto f(x-y)$ 在 $\partial B_R(0)$ 附近为零。利用 $\Delta_x f(x-y) = \Delta_y f(x-y)$，拆成球内 $B_\varepsilon(0)$ 与球外 $V_\varepsilon := B_R(0)\setminus\overline{B_\varepsilon(0)}$ 两部分：
   $$\Delta u(x) = \int_{B_\varepsilon(0)}\Phi(y)\Delta_y f(x-y)\,dy + \int_{V_\varepsilon}\Phi(y)\Delta_y f(x-y)\,dy =: I_\varepsilon + J_\varepsilon.$$
   - 由 $\Phi \in L^1_{\mathrm{loc}}$，$|I_\varepsilon| \le \|\Delta f\|_{L^\infty}\int_{B_\varepsilon(0)}|\Phi(y)|\,dy \to 0$（具体为 $O(\varepsilon^2)$ 或 $O(\varepsilon^2|\log\varepsilon|)$）。
   - 在 $V_\varepsilon$ 上对 $\Phi(y)$ 与 $f(x-y)$ 套格林第二公式，因 $\Delta\Phi = 0$ 于 $V_\varepsilon$ 且 $\partial B_R$ 上 $f = 0$，只剩内边界 $\partial B_\varepsilon(0)$（外法向指向球内 $\nu(y) = -y/\varepsilon$）：
     $$J_\varepsilon = \int_{\partial B_\varepsilon(0)}\Phi(y)\frac{\partial_y f(x-y)}{\partial\nu}\,dS(y) - \int_{\partial B_\varepsilon(0)} f(x-y)\frac{\partial\Phi}{\partial\nu}(y)\,dS(y) =: J_{\varepsilon,1} + J_{\varepsilon,2}.$$
     第一项 $|J_{\varepsilon,1}| \le \|Df\|_{L^\infty}\int_{\partial B_\varepsilon(0)}|\Phi(y)|\,dS(y) \to 0$（$O(\varepsilon)$ 或 $O(\varepsilon|\log\varepsilon|)$）。  
     第二项由（4.2）知 $\frac{\partial\Phi}{\partial\nu}(y) = \nabla\Phi(y)\cdot(-y/\varepsilon) = +\frac{1}{d\alpha_d\varepsilon^{d-1}} = \frac{1}{|\partial B_\varepsilon(0)|}$（$d=1$ 时 $\partial B_\varepsilon = \{-\varepsilon,\varepsilon\}$ 指向内部的方向导数各为 $+\frac{1}{2}$，和为 $1$），故
     $$J_{\varepsilon,2} = -\frac{1}{|\partial B_\varepsilon(0)|}\int_{\partial B_\varepsilon(0)} f(x-y)\,dS(y) \longrightarrow -f(x) \qquad (\varepsilon \to 0^+)$$
     （因 $|J_{\varepsilon,2} + f(x)| \le \sup_{|y|=\varepsilon}|f(x-y) - f(x)| \to 0$）。
   令 $\varepsilon \to 0^+$ 得 $\Delta u(x) = -f(x)$。$\square$

**注 4.1**：上述证明在 $\Delta\Phi = 0$（$x \ne 0$）之外，只依赖三条对所有维数 $d \ge 1$ 均成立的性质：$\int_{\partial B_r(0)}\frac{\partial\Phi}{\partial n}\,dS = -1$（$n = y/r$ 为球外法向），$\int_{B_r(0)}|\Phi|\,dy \to 0$，$\int_{\partial B_r(0)}|\Phi|\,dS \to 0$（$r \to 0^+$）。

**物理例子（三维静电场与库仑定律）**：当 $d = 3$ 时 $\Phi(x) = \frac{1}{4\pi|x|}$。静电场麦克斯韦方程 $\nabla\cdot\vec{E} = \frac{\rho}{\varepsilon_0},\ \nabla\times\vec{E} = 0$ 给出电势 $\vec{E} = -\nabla\varphi$（或取 $\vec{E} = +\nabla\widetilde{\Phi}$），满足 $-\Delta\varphi = \frac{\rho}{\varepsilon_0}$。对原点点电荷 $\rho(x) = q\delta_0(x)$，有 $\varphi(x) = \frac{q}{4\pi\varepsilon_0|x|}$（相应 $\widetilde{\Phi}(x) = -\frac{q}{4\pi\varepsilon_0|x|}$），取梯度即得库仑定律 $\vec{E}(x) = \frac{q}{4\pi\varepsilon_0|x|^2}\cdot\frac{x}{|x|}$。

---

# 4.2 格林函数与泊松核

本节设 $d \ge 2$，考察区域 $\Omega$ 上的 Dirichlet 问题：
$$\begin{cases}
-\Delta u = f, & \text{于 }\Omega, \\
u = g, & \text{于 }\partial\Omega.
\end{cases} \tag{4.3}$$

## 4.2.1 格林函数的定义、表示公式与对称性

**定义（格林函数，全篇唯一定义）**：设 $\Omega \subset \mathbb{R}^d$ 为区域，固定 $x \in \Omega$。若函数 $y \mapsto G(x, y)$ 形式上满足
$$-\Delta_y G(x, y) = \delta_x(y) \quad (\text{于 }\Omega), \qquad G(x, y) = 0 \quad (\text{于 }\partial\Omega), \tag{4.4}$$
则称 $G$ 为 $\Omega$ 的**格林函数（Green's function）**。其在经典意义下的严格表述为：函数 $\phi^x(y) := \Phi(y - x) - G(x, y)$ 可延拓为 $\Omega$ 内的调和函数（$\phi^x \in C^2(\Omega)\cap C(\overline{\Omega})$，称为**校正函数**），且满足边值问题
$$\Delta_y \phi^x(y) = 0 \quad (\text{于 }\Omega), \qquad \phi^x(y) = \Phi(y - x) \quad (\text{于 }\partial\Omega). \tag{4.5}$$
由此立得一般区域上构造格林函数的方法：求解（4.5）得 $\phi^x$，再令 $G(x, y) = \Phi(y - x) - \phi^x(y)$。

**定理（格林表示公式）**：设 $\Omega$ 为有界 $C^1$ 区域且存在格林函数 $G$（校正函数 $\phi^x \in C^2(\Omega)\cap C^1(\overline{\Omega})$）。若 $u \in C^2(\overline{\Omega})$ 是（4.3）的解，则对一切 $x \in \Omega$ 有
$$u(x) = \int_\Omega G(x, y) f(y)\,dy + \int_{\partial\Omega} K(x, y) g(y)\,dS(y), \qquad K(x, y) := -\frac{\partial G}{\partial\nu_y}(x, y). \tag{4.6}$$
核函数 $K(x, y)$ 称为 $\Omega$ 的**泊松核（Poisson kernel）**。

**证明**：固定 $x \in \Omega$，在挖洞区域 $V_\varepsilon := \Omega \setminus \overline{B_\varepsilon(x)}$ 上对 $u(y)$ 与 $\Phi(y - x)$ 套格林第二公式，令 $\varepsilon \to 0^+$（内球面极限与定理 4.1 证明相同：$\int_{\partial B_\varepsilon}\Phi\frac{\partial u}{\partial\nu}\to 0$，$\int_{\partial B_\varepsilon}u\frac{\partial\Phi}{\partial\nu_y} \to u(x)$），移项得
$$u(x) = \int_\Omega \Phi(y-x)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(\Phi(y-x)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial\Phi}{\partial\nu_y}(y-x)\right)dS(y). \tag{4.7}$$
另在整个 $\Omega$ 上对 $u(y)$ 与调和函数 $\phi^x(y)$ 套格林第二公式（因 $\Delta_y\phi^x = 0$）：
$$0 = \int_\Omega \phi^x(y)(-\Delta u(y))\,dy + \int_{\partial\Omega}\left(\phi^x(y)\frac{\partial u}{\partial\nu}(y) - u(y)\frac{\partial\phi^x}{\partial\nu_y}(y)\right)dS(y).$$
两式逐项相减并代入 $G(x,y) = \Phi(y-x) - \phi^x(y)$ 以及边界条件 $G|_{\partial\Omega} = 0$、$u|_{\partial\Omega} = g$，即得（4.6）。$\square$

**定理 4.5（格林函数的对称性）**：对任意 $x, y \in \Omega$ 且 $x \ne y$，有 $G(x, y) = G(y, x)$。

**证明**：令 $v(z) := G(x, z),\ w(z) := G(y, z)$。取充分小的 $\varepsilon > 0$ 使 $\overline{B_\varepsilon(x)}, \overline{B_\varepsilon(y)} \subset \Omega$ 不相交，在 $V_\varepsilon := \Omega \setminus (\overline{B_\varepsilon(x)} \cup \overline{B_\varepsilon(y)})$ 上对 $v, w$ 套格林第二公式。因 $\Delta v = \Delta w = 0$ 于 $V_\varepsilon$ 且 $v = w = 0$ 于 $\partial\Omega$，只剩两个内球面积分（$\nu$ 均指向球内）：
$$\int_{\partial B_\varepsilon(x)}\left(w\frac{\partial v}{\partial\nu} - v\frac{\partial w}{\partial\nu}\right)dS(z) + \int_{\partial B_\varepsilon(y)}\left(w\frac{\partial v}{\partial\nu} - v\frac{\partial w}{\partial\nu}\right)dS(z) = 0.$$
在 $\partial B_\varepsilon(x)$ 上 $w$ 光滑、$v(z) = \Phi(z-x) - \phi^x(z)$（$\phi^x$ 在 $x$ 附近光滑），同定理 4.1 极限得第一项趋于 $w(x)$；同理第二项趋于 $-v(y)$。故 $w(x) - v(y) = 0$，即 $G(y, x) = G(x, y)$。$\square$

---

## 4.2.2 特殊区域上的显式格林函数与泊松公式

### 情形 1：半空间 $\Omega = \mathbb{R}^d_+ := \{(x_1, \widetilde{x}) \in \mathbb{R}^d : x_1 > 0\}$

对 $x = (x_1, \widetilde{x}) \in \mathbb{R}^d_+$ 取镜像点 $\overline{x} := (-x_1, \widetilde{x}) \notin \overline{\mathbb{R}^d_+}$，校正函数取 $\phi^x(y) := \Phi(y - \overline{x})$，得半空间格林函数
$$G(x, y) = \Phi(y - x) - \Phi(y - \overline{x}) \qquad (x, y \in \mathbb{R}^d_+,\ x \ne y).$$
在边界 $\{y_1 = 0\}$ 上 $\nu = (-1, 0, \dots, 0)$ 且 $|y - x| = |y - \overline{x}| = \bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{1/2}$。由（4.2）算得 $-\frac{\partial G}{\partial\nu_y} = \partial_{y_1} G|_{y_1=0}$，即**半空间泊松核与泊松公式**：
$$K(x, \widetilde{y}) := \frac{2x_1}{d\alpha_d}\frac{1}{\bigl(x_1^2 + |\widetilde{x} - \widetilde{y}|^2\bigr)^{d/2}}, \qquad u(x) = \int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})g(\widetilde{y})\,d\widetilde{y} \qquad (x \in \mathbb{R}^d_+). \tag{4.8}$$
（$d = 2$ 时 $K(x, y_2) = \frac{1}{\pi}\frac{x_1}{x_1^2 + (x_2 - y_2)^2}$，即复分析中的半平面泊松核。）

**引理（半空间泊松核积分为 $1$）**：对任意 $x \in \mathbb{R}^d_+$，有 $\displaystyle\int_{\mathbb{R}^{d-1}} K(x, \widetilde{y})\,d\widetilde{y} = 1$。

**证明**：取 $R > 2|x|$，在有界半圆球 $U_R := B_R(0) \cap \mathbb{R}^d_+$ 上对常值函数 $u \equiv 1$ 与半空间格林函数 $G(x, y)$ 套用格林第二公式（同（4.7）挖去 $B_\varepsilon(x)$ 后令 $\varepsilon \to 0^+$）。记底面盘 $D_R := \{y_1 = 0,\ |\widetilde{y}| \le R\}$（其上 $G = 0$）与半球面 $S_R^+ := \partial B_R(0) \cap \mathbb{R}^d_+$，得
$$1 = \int_{D_R} K(x, \widetilde{y})\,d\widetilde{y} - \int_{S_R^+}\frac{\partial G}{\partial\nu_y}(x, y)\,dS(y).$$
在 $S_R^+$ 上对 $\nabla_y\Phi(y-z)$ 在 $x, \overline{x}$ 间用中值定理，由 $|D^2\Phi(w)| \le C|w|^{-d}$ 得 $|\nabla_y G(x,y)| \le C|x-\overline{x}|R^{-d}$；而 $|S_R^+| = O(R^{d-1})$，故半球面积分为 $O(R^{-1}) \to 0$。令 $R \to \infty$ 即证。$\square$

**命题 4.4（半空间泊松公式的严格验证）**：设 $g \in C_b(\mathbb{R}^{d-1})$，由（4.8）定义 $u$。则：
1. $u \in C^\infty(\mathbb{R}^d_+) \cap L^\infty(\mathbb{R}^d_+)$，且在 $\mathbb{R}^d_+$ 中满足 $\Delta u = 0$；
2. 对每个 $\widetilde{y}_0 \in \mathbb{R}^{d-1}$，满足 $\displaystyle\lim_{\mathbb{R}^d_+ \ni x \to (0, \widetilde{y}_0)} u(x) = g(\widetilde{y}_0)$；
3. $u$ 是半空间 Dirichlet 问题的**唯一有界解**（去掉有界性则不唯一：$\widetilde{u}(x) = u(x) + k x_1$ 也是解）。

**证明**：
1. 由反射等距性 $|y - \overline{x}| = |\overline{y} - x|$ 知 $G(x, y) = G(y, x)$，故对固定边界点 $\widetilde{y}$，$x \mapsto K(x, \widetilde{y})$ 在 $\mathbb{R}^d_+$ 上光滑调和；在任意紧子集 $E \Subset \mathbb{R}^d_+$ 上 $|D_x^\alpha K(x, \widetilde{y})| \le C_{\alpha,E}(1+|\widetilde{y}|)^{-d} \in L^1(\mathbb{R}^{d-1})$，由控制收敛定理可在积分号下任意求导，得 $u \in C^\infty(\mathbb{R}^d_+)$ 且 $\Delta u = 0$。又 $K > 0$ 且 $\int K = 1$，故 $|u(x)| \le \|g\|_{L^\infty}$。
2. 固定 $\widetilde{y}_0 \in \mathbb{R}^{d-1}$ 与 $\varepsilon > 0$，取 $\delta > 0$ 使 $|\widetilde{y} - \widetilde{y}_0| < \delta \implies |g(\widetilde{y}) - g(\widetilde{y}_0)| < \varepsilon$。由 $\int K = 1$ 拆分积分：
   $$|u(x) - g(\widetilde{y}_0)| \le \varepsilon + 2\|g\|_{L^\infty}\int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta} K(x, \widetilde{y})\,d\widetilde{y}.$$
   当 $|\widetilde{x} - \widetilde{y}_0| < \delta/2$ 时，尾部区域上有 $|\widetilde{x} - \widetilde{y}| \ge \frac{1}{2}|\widetilde{y} - \widetilde{y}_0|$，故
   $$\int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta} K(x, \widetilde{y})\,d\widetilde{y} \le \frac{2^{d+1}x_1}{d\alpha_d}\int_{|\widetilde{y}-\widetilde{y}_0|\ge\delta}\frac{d\widetilde{y}}{|\widetilde{y}-\widetilde{y}_0|^d} = C_\delta x_1 \longrightarrow 0 \qquad (x_1 \to 0^+)$$
   （$\mathbb{R}^{d-1}$ 上球坐标体积元为 $r^{d-2}dr$，$\int_\delta^\infty r^{-2}\,dr = \delta^{-1} < \infty$）。由 $\varepsilon$ 任意即证。
3. 唯一性将在 §4.3.4 Liouville 定理之后用 Schwarz 奇反射法补齐。$\square$

---

### 情形 2：球 $\Omega = B_R(0)$

对 $x \in \mathbb{R}^d \setminus \{0\}$ 定义球面反演点 $\overline{x} := \frac{R^2}{|x|^2}x$。

**引理 4.3（阿波罗尼斯球 / 圆）**：对 $|y| = R$ 与 $x \ne 0$，有 $\displaystyle\frac{|y - x|}{|y - \overline{x}|} = \frac{|x|}{R}$（$d = 2$ 时即阿波罗尼斯圆）。

**证明**：利用 $|y|^2 = R^2$、$\frac{|x|^2}{R^2}\overline{x} = x$ 与 $\frac{|x|^2}{R^2}|\overline{x}|^2 = R^2$ 直接展开：
$$|y - x|^2 - \frac{|x|^2}{R^2}|y - \overline{x}|^2 = \left(1 - \frac{|x|^2}{R^2}\right)|y|^2 + |x|^2 - \frac{|x|^2|\overline{x}|^2}{R^2} - 2y\cdot\left(x - \frac{|x|^2}{R^2}\overline{x}\right) = 0. \qquad \square$$

由引理 4.3，对 $x \ne 0$ 取校正函数 $\phi^x(y) := \Phi\!\left(\frac{|x|}{R}(y - \overline{x})\right)$（无论 $d = 2$ 还是 $d \ge 3$ 均在 $B_R(0)$ 内调和），对 $x = 0$ 取 $\phi^0(y) := \Phi(R)$，得球 $B_R(0)$ 的格林函数：
$$G(x, y) = \begin{cases}
\Phi(y - x) - \Phi\!\left(\dfrac{|x|}{R}(y - \overline{x})\right), & x \in B_R(0)\setminus\{0\}, \\[8pt]
\Phi(y) - \Phi(R), & x = 0.
\end{cases} \tag{4.9}$$
在 $y \in \partial B_R(0)$ 上由（4.2）、$\frac{|x|^2}{R^2}\overline{x}_j = x_j$ 与引理 4.3 算得：
$$\partial_{y_j}\Phi(y-x) = -\frac{1}{d\alpha_d}\frac{y_j - x_j}{|y-x|^d}, \qquad \partial_{y_j}\phi^x(y) = -\frac{1}{d\alpha_d}\frac{\frac{|x|^2}{R^2}y_j - x_j}{|y-x|^d}.$$
与外法向 $\nu(y) = y/R$ 作点积（利用 $\sum y_j^2 = R^2$），得
$$\frac{\partial G}{\partial\nu_y}(x, y) = -\frac{1}{d\alpha_d R|y-x|^d}\left(1 - \frac{|x|^2}{R^2}\right)\sum_{j=1}^d y_j^2 = -\frac{R^2 - |x|^2}{d\alpha_d R|x - y|^d}$$
（$x = 0$ 时直接算得 $-\frac{\partial G}{\partial\nu_y}(0, y) = \frac{1}{d\alpha_d R^{d-1}}$，完全一致）。从而得到**球 $B_R(0)$ 的泊松核与泊松公式**：
$$K(x, y) := \frac{R^2 - |x|^2}{d\alpha_d R |x - y|^d}, \qquad u(x) = \int_{\partial B_R(0)} K(x, y)g(y)\,dS(y) \qquad (x \in B_R(0)). \tag{4.10}$$

**定理（球上的泊松公式，对应原讲义注 4.2）**：设 $g \in C(\partial B_R(0))$，由（4.10）定义 $u$。则 $u \in C^\infty(B_R(0)) \cap C(\overline{B_R(0)})$ 是球 $B_R(0)$ 上拉普拉斯方程 Dirichlet 问题的唯一解。

**证明**：对 $u \equiv 1$ 用（4.6）得 $\int_{\partial B_R(0)} K(x, y)\,dS(y) = 1$，且 $K > 0$；对固定 $y \in \partial B_R(0)$，$x \mapsto K(x, y)$ 光滑调和，故 $u \in C^\infty(B_R(0))$ 且 $\Delta u = 0$。对边界极限，任取 $y_0 \in \partial B_R(0)$ 与 $\delta > 0$，当 $|x - y_0| < \delta/2$ 时在尾部 $\{|y - y_0| \ge \delta\}$ 上有 $|x - y| \ge \delta/2$，从而
$$\int_{\partial B_R(0) \cap \{|y-y_0|\ge\delta\}} K(x, y)\,dS(y) \le \frac{R^2 - |x|^2}{d\alpha_d R(\delta/2)^d}|\partial B_R(0)| \longrightarrow 0 \qquad (x \to y_0),$$
同命题 4.4 逼近恒等元论证得 $\lim_{x\to y_0} u(x) = g(y_0)$。唯一性由后文定理 4.9 给出。$\square$

---

# 4.3 调和函数

若 $u \in C^2(\Omega)$ 且在开集 $\Omega \subset \mathbb{R}^d$ 上满足 $\Delta u = 0$，称 $u$ 为 $\Omega$ 中的**调和函数**。

## 4.3.1 平均值性质与自动光滑性

**定理 4.6（平均值性质及其逆命题）**：设 $u \in C^2(\Omega)$。则 $u$ 调和，当且仅当对任意满足 $\overline{B_r(x)} \subset \Omega$ 的球，有
$$u(x) = \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS = \frac{1}{|B_r(x)|}\int_{B_r(x)} u\,dy. \tag{4.11}$$

**证明**：固定 $x \in \Omega$，令 $\phi(r) := \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} u(x + r\omega)\,dS(\omega)$。对 $r$ 求导并套散度定理（对 $\omega$ 求散度多出链式法则因子 $r$）：
$$\phi'(r) = \frac{1}{|\partial B_1(0)|}\int_{\partial B_1(0)} \nabla u(x+r\omega)\cdot\omega\,dS(\omega) = \frac{r}{d\alpha_d}\int_{B_1(0)} \Delta u(x+r\omega)\,d\omega = \frac{r}{d|B_r(x)|}\int_{B_r(x)}\Delta u(y)\,dy.$$
- **（$\Rightarrow$）** $\Delta u = 0 \implies \phi'(r) \equiv 0$，故 $\phi(r) = \lim_{s\to 0^+}\phi(s) = u(x)$；由球坐标公式 $\int_{B_r(x)} u\,dy = \int_0^r u(x)\,d\alpha_d s^{d-1}\,ds = |B_r(x)| u(x)$ 得第二等号。
- **（$\Leftarrow$）** 反设 $\Delta u(x) > 0$，由连续性在某小球 $B_r(x)$ 上 $\Delta u > 0$，上式给 $\phi'(r) > 0$，与 $\phi$ 为常数矛盾。$\square$

**命题 4.7（自动光滑性）**：若 $u \in C(\Omega)$ 满足球面平均值性质 $u(x) = \frac{1}{|\partial B_r(x)|}\int_{\partial B_r(x)} u\,dS$，则 $u \in C^\infty(\Omega)$ 且调和。特别地，**任意调和函数均属于 $C^\infty(\Omega)$**。

**证明**：取径向对称光滑紧支集函数 $\eta \in C_c^\infty(B_1(0))$ 满足 $\eta \ge 0$、$\int_{B_1(0)}\eta = 1$（例如 $|y| < 1$ 时 $\eta(y) = c\exp\!\left(\frac{1}{|y|^2 - 1}\right)$，$|y| \ge 1$ 时为 $0$）。令 $\eta_\varepsilon(y) := \varepsilon^{-d}\eta(y/\varepsilon) =: \widetilde{\eta}_\varepsilon(|y|)$，在 $\Omega_\varepsilon := \{x \in \Omega : \operatorname{dist}(x, \partial\Omega) > \varepsilon\}$ 上定义 $u_\varepsilon(x) := (u * \eta_\varepsilon)(x) = \int_\Omega u(z)\eta_\varepsilon(x-z)\,dz \in C^\infty(\Omega_\varepsilon)$。另一方面，由球坐标与球面平均值性质：
$$u_\varepsilon(x) = \int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)\left(\int_{\partial B_r(0)} u(x-y)\,dS(y)\right)dr = u(x)\int_0^\varepsilon \widetilde{\eta}_\varepsilon(r)|\partial B_r(0)|\,dr = u(x)\int_{B_\varepsilon(0)}\eta_\varepsilon(y)\,dy = u(x).$$
由 $\varepsilon > 0$ 任意得 $u \in C^\infty(\Omega)$，再由定理 4.6 逆命题知 $u$ 调和。$\square$

---

## 4.3.2 最大值原理与唯一性

**注 4.3**：开集 $\Omega$ 连通，是指若 $\Omega = A \cup B$（$A, B$ 为不交相对开集）则 $A = \varnothing$ 或 $B = \varnothing$（等价于既开又闭子集只有 $\varnothing$ 与 $\Omega$）。

**定理 4.8（调和函数的最大值原理）**：设 $\Omega \subset \mathbb{R}^d$ 为有界开集，$u \in C^2(\Omega)\cap C(\overline{\Omega})$ 在 $\Omega$ 中调和，则：
1. **（弱最大值原理）** $\displaystyle\max_{\overline{\Omega}} u = \max_{\partial\Omega} u$；
2. **（强最大值原理）** 若 $\Omega$ 连通且存在 $x_0 \in \Omega$ 使 $u(x_0) = \max_{\overline{\Omega}} u$，则 $u$ 为常数。

**证明**：先证（2）：令 $M := \max_{\overline{\Omega}} u$，$A := \{x \in \Omega : u(x) = M\} \ne \varnothing$。因 $u$ 连续，$A$ 相对闭；对 $x \in A$ 与 $\overline{B_r(x)} \subset \Omega$，由 $M = u(x) = \frac{1}{|B_r(x)|}\int_{B_r(x)} u \le M$ 及 $u \le M$ 连续，迫使 $u \equiv M$ 于 $B_r(x)$，故 $A$ 开；由连通性得 $A = \Omega$。再推（1）：由 $\overline{\Omega}$ 紧致，$u$ 在某点 $x_0 \in \overline{\Omega}$ 取到最大值 $M$；若 $x_0 \in \Omega$，在 $x_0$ 所在连通分支 $\Omega_0$ 上用（2）得 $u \equiv M$ 于 $\Omega_0$，由连续性在 $\partial\Omega_0 \subset \partial\Omega$ 上亦取 $M$。$\square$

**定理 4.9（有界域泊松方程解的唯一性）**：有界开集 $\Omega$ 上边值问题 $-\Delta u = f$（于 $\Omega$）、$u = g$（于 $\partial\Omega$）在 $C^2(\Omega)\cap C(\overline{\Omega})$ 中的解至多唯一。

**证明**：对两解之差 $\pm(u_1 - u_2)$ 应用定理 4.8（1）即得。$\square$

**命题 4.10 / 引理 4.19（含零阶项算子的弱最大值原理）**：设 $\Omega$ 为有界开集，$Lu := -\Delta u + c(x)u$（$c \in C(\Omega),\ c \ge 0$）。若 $u \in C^2(\Omega)\cap C(\overline{\Omega})$ 满足 $Lu \le 0$ 于 $\Omega$，则
$$\max_{\overline{\Omega}} u \le \max_{\partial\Omega} u^+, \qquad u^+ := \max(u, 0). \tag{4.12}$$

**证明**：
- **先设 $Lu < 0$**：令 $x_0 \in \overline{\Omega}$ 为最大值点。若 $x_0 \in \Omega$ 且 $u(x_0) > 0$，则 $\operatorname{Hess} u(x_0)$ 半负定 $\implies -\Delta u(x_0) \ge 0$，又 $c(x_0)u(x_0) \ge 0$，得 $Lu(x_0) \ge 0$，矛盾。故必有 $x_0 \in \partial\Omega$ 或 $u(x_0) \le 0$，（4.12）成立。
- **一般情形 $Lu \le 0$（两种等价方法）**：
  - *方法一*：记 $V := \{x \in \Omega : u(x) > 0\}$（若空则平凡）。在 $V$ 上 $-\Delta u = Lu - cu \le 0$，令 $v_\varepsilon(x) := u(x) + \varepsilon|x|^2$（$\varepsilon > 0$），则 $-\Delta v_\varepsilon = -\Delta u - 2d\varepsilon < 0$，由严格情形（$c \equiv 0$）得 $\max_{\overline{V}} v_\varepsilon = \max_{\partial V} v_\varepsilon$，令 $\varepsilon \to 0^+$ 得 $\max_{\overline{V}} u = \max_{\partial V} u \le \max_{\partial\Omega} u^+$。
  - *方法二*：取足够大的常数 $M$ 使 $\Omega$ 上恒有 $e^{x_1} - M \le 0$，令 $u_\varepsilon(x) := u(x) + \varepsilon(e^{x_1} - M)$，则 $Lu_\varepsilon = Lu - \varepsilon e^{x_1} + c\varepsilon(e^{x_1} - M) < 0$；由严格情形得 $\max_{\overline{\Omega}} u_\varepsilon \le \max_{\partial\Omega} u_\varepsilon^+$，令 $\varepsilon \to 0^+$ 即证。$\square$

---

## 4.3.3 对比：热方程的平均值性质

对热核 $G(t, x) := (4\pi t)^{-d/2}\exp\!\left(-\frac{|x|^2}{4t}\right)$（$t > 0$）定义热球 $E(t, x; r) := \{(s, y) \in \mathbb{R}^{d+1} : s \le t,\ G(t-s, x-y) \ge r^{-d}\}$ 与抛物柱体 $\Omega_T := \Omega \times (0, T]$。

**定理 4.11（热方程的平均值公式，Evans §2.3.2 定理 3）**：设 $u \in C^{1,2}(\Omega_T)$ 满足 $u_t = \Delta u$ 于 $\Omega_T$，则当 $E(t, x; r) \subset \Omega_T$ 时有
$$u(t, x) = \frac{1}{4r^d}\iint_{E(t, x; r)} u(s, y)\frac{|x - y|^2}{(t - s)^2}\,dy\,ds.$$
（完整证明见 Evans §2.3.2 定理 3：平移至 $(0,0)$ 后作抛物缩放 $(s, y) \mapsto (r^2 s, r y)$ 对 $r$ 求导，借辅助函数 $\psi(s, y) = -\frac{d}{2}\log(-4\pi s) + \frac{|y|^2}{4s} + d\log r$ 分部积分证 $\phi'(r) = 0$，再算常数 $\iint_{E(0,0;1)}\frac{|y|^2}{s^2}\,dy\,ds = 4$。）

---

## 4.3.4 导数的局部估计、解析性、Liouville 定理与 Harnack 不等式

**定理 4.12（导数的局部估计）**：设 $u$ 在 $\Omega \subset \mathbb{R}^d$ 中调和，则对一切 $B_r(x_0) \subset \Omega$ 与 $|\alpha| = k$，有
$$|D^\alpha u(x_0)| \le \frac{c_k}{r^{d+k}}\|u\|_{L^1(B_r(x_0))}, \qquad c_0 = \frac{1}{\alpha_d},\quad c_k = \frac{(2^{d+1}dk)^k}{\alpha_d}\ (k \ge 1). \tag{4.13}$$

**证明**：对 $k$ 归纳。$k = 0$ 即实心球平均值性质。对任意调和函数 $v$ 与 $B_s(x_0) \subset \Omega$，由 $\partial_{x_j} v$ 调和及散度定理（$F = v e_j$）得
$$|\partial_{x_j} v(x_0)| = \frac{1}{|B_s(x_0)|}\left|\int_{\partial B_s(x_0)} v\,\nu_j\,dS\right| \le \frac{d}{s}\|v\|_{L^\infty(\partial B_s(x_0))}. \tag{4.14}$$
- $k = 1$：在（4.14）中取 $v = u,\ s = r/2$，对任意 $x \in \partial B_{r/2}(x_0)$ 由 $B_{r/2}(x) \subset B_r(x_0)$ 与 $k = 0$ 得 $|u(x)| \le \frac{2^d}{\alpha_d r^d}\|u\|_{L^1(B_r(x_0))}$，代入即得。
- 归纳步（$k \ge 2$）：写 $D^\alpha u = \partial_{x_j} D^\beta u$（$|\beta| = k-1$），对 $v = D^\beta u$ 用（4.14）并在 $x \in \partial B_s(x_0)$ 上对 $B_{r-s}(x) \subset B_r(x_0)$ 用归纳假设，得 $|D^\alpha u(x_0)| \le \frac{d c_{k-1}}{s(r-s)^{d+k-1}}\|u\|_{L^1(B_r(x_0))}$。取 $s = \frac{r}{k},\ r - s = \frac{k-1}{k}r$：
  $$\frac{d c_{k-1}}{(r/k)\bigl(\frac{k-1}{k}r\bigr)^{d+k-1}} = \frac{2^{(d+1)(k-1)}d^k k^k}{\alpha_d r^{d+k}}\left(\frac{k}{k-1}\right)^d < \frac{(2^{d+1}dk)^k}{\alpha_d r^{d+k}} = \frac{c_k}{r^{d+k}}$$
  （因 $k \ge 2 \implies (k/(k-1))^d \le 2^d < 2^{d+1}$）。$\square$

**应用 1（实解析性）**：若 $u$ 在 $\Omega$ 中调和，则 $u$ 在 $\Omega$ 中实解析。

**证明**：固定 $x_0 \in \Omega$，取 $r := \frac{1}{4}\operatorname{dist}(x_0, \partial\Omega)$，$M := \frac{1}{\alpha_d r^d}\|u\|_{L^1(B_{2r}(x_0))}$。对一切 $x \in B_r(x_0)$ 有 $B_r(x) \subset B_{2r}(x_0)$，由（4.13）及初等不等式 $k^k < e^k k!$（来自 $e^k = \sum\frac{k^m}{m!}$）、$k! \le d^k \alpha!$（来自 $d^k = \sum_{|\alpha|=k}\frac{k!}{\alpha!}$），得一致导数界
$$\|D^\alpha u\|_{L^\infty(B_r(x_0))} \le M\left(\frac{2^{d+1}d^2 e}{r}\right)^{|\alpha|}\alpha!.$$
对 $g(\tau) := u(x_0 + \tau(x - x_0))$ 写 $N$ 阶 Lagrange 余项并取 $\tau = 1$：存在 $\theta \in [0, 1]$ 使
$$|R_N(x)| = \left|\sum_{|\alpha|=N}\frac{D^\alpha u(x_0 + \theta(x-x_0))}{\alpha!}(x-x_0)^\alpha\right| \le \sum_{|\alpha|=N} M\left(\frac{2^{d+1}d^2 e}{r}\right)^N |x-x_0|^N.$$
当 $|x - x_0| < \rho := \frac{r}{2^{d+2}d^3 e}$ 时，因阶数为 $N$ 的多重指标数不超过 $d^N$，得 $|R_N(x)| \le M d^N (2d)^{-N} = M 2^{-N} \to 0$。$\square$

**应用 2 — 定理 4.13（Liouville 定理）**：若 $u$ 在 $\mathbb{R}^d$ 中调和且有界，则 $u$ 为常数。

**证明**：对任意 $x_0 \in \mathbb{R}^d$ 与 $r > 0$，由（4.13）（$k = 1$）得 $|\nabla u(x_0)| \le \frac{\sqrt{d}\,c_1\alpha_d}{r}\|u\|_{L^\infty(\mathbb{R}^d)} \to 0$（$r \to \infty$），故 $\nabla u \equiv 0$。$\square$

**补证命题 4.4(3)（半空间有界调和解唯一性，Schwarz 奇反射法）**：设 $w \in C^2(\mathbb{R}^d_+)\cap C(\overline{\mathbb{R}^d_+})$ 调和有界且 $w(0, \widetilde{x}) = 0$。作关于 $\{x_1 = 0\}$ 的奇延拓 $\widetilde{w} \in C(\mathbb{R}^d)$（$x_1 < 0$ 时取 $-w(-x_1, \widetilde{x})$）。任取 $x_0 = (0, \widetilde{x}_0)$ 与球 $B_r(x_0)$，用球泊松公式（4.10）以 $\widetilde{w}|_{\partial B_r(x_0)}$ 造调和函数 $v$；因边值与球泊松核的奇对称性，$v$ 关于 $x_1$ 为奇函数，从而在 $\{x_1 = 0\} \cap B_r(x_0)$ 上为零。在有界半圆球 $B_r^+(x_0)$ 上 $v$ 与 $w$ 边界值全同，由定理 4.9 得 $v \equiv w$，再由奇对称得 $v \equiv \widetilde{w}$ 于整个 $B_r(x_0)$。故 $\widetilde{w}$ 全空间调和有界，由定理 4.13 及 $\widetilde{w}(0, \widetilde{x}) = 0$ 得 $w \equiv 0$。$\square$

**应用 3 — 命题 4.14**：设 $f \in C_c^2(\mathbb{R}^d)$ 且 $d \ge 3$，则 $-\Delta u = f$ 于 $\mathbb{R}^d$ 的全部有界 $C^2$ 解恰为 $u(x) = (\Phi * f)(x) + c$（$c \in \mathbb{R}$）。

**证明**：$d \ge 3$ 时 $\Phi(x) = c_d|x|^{2-d}$ 衰减至 $0$，故 $u_0 = \Phi * f$ 有界且由定理 4.1 为解；任意另一有界解与 $u_0$ 之差全空间调和有界，由定理 4.13 为常数。$\square$（注：$d = 2$ 时 $\Phi(x) = -\frac{1}{2\pi}\log|x|$ 发散，若 $\int f \ne 0$ 则 $\Phi * f$ 无界。）

**定理 4.15（Harnack 不等式）**：设 $u \ge 0$ 在 $\Omega$ 中调和，$V \Subset \Omega$ 为连通开集，则存在仅依赖 $V, \Omega, d$（与 $u$ 无关）的常数 $C \ge 1$，使得
$$\sup_V u \le C \inf_V u.$$

**证明**：令 $r := \frac{1}{4}\operatorname{dist}(V, \partial\Omega) > 0$。对任意距 $\partial\Omega$ 超过 $2r$ 且 $|p - q| \le r$ 的 $p, q \in \Omega$，有 $B_r(q) \subset B_{2r}(p) \subset \Omega$，由 $u \ge 0$ 与实心球平均值性质得
$$u(p) = \frac{1}{\alpha_d(2r)^d}\int_{B_{2r}(p)} u\,dz \ge \frac{1}{2^d\alpha_d r^d}\int_{B_r(q)} u\,dz = 2^{-d} u(q).$$
因 $\overline{V}$ 紧致，用有限个球 $\{B_{r/2}(z_j)\}_{j=1}^N$（$z_j \in \overline{V}$，球内各点距 $\partial\Omega$ 至少 $\frac{7}{2}r > 2r$）覆盖 $\overline{V}$；由 $V$ 连通，该族球的邻接图连通，故任意 $x, y \in V$ 间存在长度 $m \le N$ 的相交球链，取相邻球交点成点链 $w_0 = x, \dots, w_m = y$（$|w_{i-1} - w_i| < r$），迭代 $m$ 次得 $u(x) \le 2^{dN}u(y)$。$\square$

---

# 4.4 $L^2$ 稳定性（能量方法）

考察方程
$$-\Delta u + c(x)u = f \quad (\text{于 }\Omega), \qquad u = 0 \quad (\text{于 }\partial\Omega), \tag{4.15}$$
其中 $c \in C(\Omega),\ c \ge 0$。先给出经典情形的 Poincaré 不等式（对应后文定理 4.28）：

**引理（经典 Poincaré 不等式）**：设 $\Omega \subset [0, L] \times \mathbb{R}^{d-1}$ 为有界开集，$u \in C^1(\Omega)\cap C(\overline{\Omega})$ 且 $u|_{\partial\Omega} = 0$，则
$$\int_\Omega |u(x)|^2\,dx \le L^2 \int_\Omega |\nabla u(x)|^2\,dx. \tag{4.16}$$

**证明**：对任意 $(x_1, \widetilde{x}) \in \Omega$，沿 $x_1$ 轴向左首次碰壁于 $(a, \widetilde{x}) \in \partial\Omega$（$u(a, \widetilde{x}) = 0$）。由微积分基本定理与 Cauchy–Schwarz：
$$|u(x_1, \widetilde{x})|^2 = \left|\int_a^{x_1}\partial_{x_1} u(s, \widetilde{x})\,ds\right|^2 \le (x_1 - a)\int_a^{x_1}|\partial_{x_1} u(s, \widetilde{x})|^2\,ds \le L\int_{\{s:(s,\widetilde{x})\in\Omega\}}|\nabla u(s, \widetilde{x})|^2\,ds.$$
先对 $x_1$ 积分（区间总长 $\le L$），再对 $\widetilde{x}$ 积分即证。$\square$

**命题 4.16（$L^2$ 稳定性估计）**：设 $u \in C^2(\overline{\Omega})$ 满足（4.15），$c \ge 0,\ f \in L^2(\Omega)$（无界域时附加 $u, \nabla u \in L^2(\Omega)$ 且无穷远边界项为零）。
1. 若 $\Omega$ **有界**，存在仅依赖 $\Omega$ 直径的常数 $C > 0$，使 $\displaystyle\int_\Omega |u|^2\,dx + \int_\Omega |\nabla u|^2\,dx \le C\int_\Omega f^2\,dx$；
2. 若进一步有 **$c(x) \ge c_0 > 0$**，则对**任意区域 $\Omega$** 均有 $\displaystyle\int_\Omega |\nabla u|^2\,dx + \frac{c_0}{2}\int_\Omega |u|^2\,dx \le \frac{1}{2c_0}\int_\Omega f^2\,dx$。

**证明**：（4.15）两边乘 $u$ 积分并套格林第一公式（$u|_{\partial\Omega}=0$），得能量等式 $\int_\Omega |\nabla u|^2 + \int_\Omega c|u|^2 = \int_\Omega fu$，再对右端用 Cauchy–Young 不等式 $|fu| \le \frac{1}{2\varepsilon}f^2 + \frac{\varepsilon}{2}u^2$：
1. 有界域时丢去 $\int c|u|^2 \ge 0$ 并代入（4.16）（记 $K = L^2$），得 $\int|\nabla u|^2 \le \frac{1}{2\varepsilon}\int f^2 + \frac{\varepsilon K}{2}\int|\nabla u|^2$；取 $\varepsilon = 1/K$ 移项得 $\int|\nabla u|^2 \le K\int f^2$，再套一次（4.16）得 $C = K(K+1)$。
2. $c \ge c_0 > 0$ 时得 $\int|\nabla u|^2 + c_0\int|u|^2 \le \frac{1}{2\varepsilon}\int f^2 + \frac{\varepsilon}{2}\int|u|^2$，取 $\varepsilon = c_0$ 移项即证。$\square$

---

# 4.5 $L^\infty$ 稳定性（比较原理与屏障函数）

本节固定有界开集 $\Omega \subset \mathbb{R}^d$ 与算子 $Lu := -\Delta u + c(x)u$（$c \in C(\Omega),\ c \ge 0$）。

**引理 4.18（比较原理）**：若 $u, v \in C^2(\Omega)\cap C(\overline{\Omega})$ 满足 $Lu \le Lv$ 于 $\Omega$ 且 $u \le v$ 于 $\partial\Omega$，则 $u \le v$ 于 $\overline{\Omega}$。

**证明**：对 $w := u - v$ 应用命题 4.10 / 引理 4.19 得 $\max_{\overline{\Omega}} w \le \max_{\partial\Omega} w^+ = 0$。$\square$

**定理 4.17（$L^\infty$ 稳定性估计）**：设 $u \in C^2(\Omega)\cap C(\overline{\Omega})$ 满足 $-\Delta u + c(x)u = f$（于 $\Omega$）、$u = g$（于 $\partial\Omega$），其中 $c \ge 0$ 且 $f$ 有界。则存在仅依赖 $\Omega$ 直径的常数 $C > 0$，使得
$$\max_{\overline{\Omega}}|u| \le C\left(\sup_\Omega|f| + \max_{\partial\Omega}|g|\right). \tag{4.17}$$

**证明**：记 $G := \max_{\partial\Omega}|g|,\ F := \sup_\Omega|f|$。平移使 $\Omega \subset [-L, L] \times \mathbb{R}^{d-1}$，构造二次屏障函数 $w(x) := G + \frac{F}{2}(L^2 - x_1^2)$。在 $\overline{\Omega}$ 上有 $w \ge G \ge 0$（故 $\partial\Omega$ 上 $w \ge \pm g$），在 $\Omega$ 内有 $Lw = F + cw \ge F \ge \pm f$。分别对 $u, w$ 与 $-u, w$ 用引理 4.18 得 $-w \le u \le w$，即
$$\max_{\overline{\Omega}}|u| \le \max_{\overline{\Omega}} w \le G + \frac{L^2}{2}F \le \max\!\left(1, \frac{L^2}{2}\right)\left(\sup_\Omega|f| + \max_{\partial\Omega}|g|\right). \qquad \square$$

*(注：若算子含一阶项 $Lu = -\Delta u + b(x)\cdot\nabla u + c(x)u$，可改用指数屏障 $w(x) = G + F(M - \lambda e^{\mu x_1})$，取 $\mu$ 足够大使 $\mu^2 - \|b\|_{L^\infty}\mu > 0$ 再取 $\lambda, M$ 使 $Lw \ge F$ 且 $M \ge \lambda e^{\mu L}$；对无一阶项情形取 $\mu = 1,\ \lambda = e^L,\ M = e^{2L}$ 亦得估计 $G + e^{2L}F$，但上面的二次屏障常数 $\frac{L^2}{2}$ 更紧更直接。)*
