---
title: Honor PDE 课程讲义 - 1.1-1.2 偏微分方程的推导与本课程的关键问题
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 1
---

作者：Li Liying

原讲义日期：2026 年 10 月 19 日

# 1 引言

## 1.1 偏微分方程的推导

许多偏微分方程都源自物理模型。理解这些模型能够帮助我们深入认识方程背后的直觉。本节将从基本的物理原理出发，推导几个常见的偏微分方程。

### 1.1.1 输运方程

设未知函数为 $u(t,x):\mathbb R_+\times\mathbb R\to\mathbb R$。变量 $t$ 是时间坐标，$x$ 是空间坐标。变量 $u$ 可以表示某种物质的密度、速度场等。

作为说明，假设我们正在模拟交通流，$u(t,x)$ 表示 $(t,x)$ 处的汽车密度。设 $a<b$。首先有质量守恒（conservation of mass）方程$$\frac{d}{dt}\left(\int_a^b u(t,x)\,dx\right)=J(t,a)-J(t,b)。\tag{1.1}$$这里，左端是汽车总数的变化率，而 $J(t,x)$ 是 $(t,x)$ 处的通量（flux）：单位时间内从 $x$ 左侧向右侧移动的汽车数目。

假设 $u$ 和 $J$ 足够光滑，从而可以求导并交换求导与积分的次序。对 (1.1) 关于 $t$ 求导，得到$$\int_a^b\partial_tu(t,x)\,dx=J(t,a)-J(t,b)=-\int_a^b\partial_xJ(t,x)\,dx。$$于是$$\int_a^b\left[\partial_tu(t,x)+\partial_xJ(t,x)\right]dx=0。$$由于 $a,b$ 是任意的，且被积函数是连续函数，必有$$\partial_tu(t,x)+\partial_xJ(t,x)=0。\tag{1.2}$$这就是 (1.1) 的微分形式。

接下来，我们需要建立 $J$ 与 $u$ 之间的关系，以消去未知量 $J$，从而闭合关于 $u$ 的方程。由于 $u$ 是密度，根据通量的物理含义，有$$J(t,x)=u\cdot V(t,x)，$$其中 $V(t,x)$ 是速度场。还需要确定速度如何依赖于密度；这取决于具体模型。下面给出几个例子。

- $V(t,x)=\mathrm{const}$。此时 (1.2) 化为$$\partial_tu+c\partial_xu=0。$$  可以验证，其一般解为 $u(t,x)=\varphi(x-ct)$，也就是说，初始密度分布 $\varphi(\cdot)$ 以恒定速度 $c$ 移动。

- $V(t,x)=1-u$。这是一个更符合实际的交通堵塞模型：速度随着密度增大而降低，并且当最大密度为 $u=1$ 时，交通流完全停止。所得方程为$$\partial_tu+\partial_x\bigl(u(1-u)\bigr)=0=\partial_tu+\partial_xu-2u\cdot\partial_xu=0。$$  虽然这个方程看起来很简单，但它是一个非线性偏微分方程，并且会表现出激波形成等非平凡行为。

于是得到输运方程的一般形式$$\partial_tu+\partial_x\bigl(uV(u)\bigr)=0，\tag{1.3}$$其中 $V:\mathbb R\to\mathbb R$ 是依赖于模型的函数。

我们还可以将 (1.3) 推广到维数 $d>1$ 的情形。先通过匹配量纲猜测方程的形式，然后再利用质量守恒给出严格推导。

由于 $u$ 是密度，它是一个多元函数$$u(t,x):\mathbb R_+\times\mathbb R^d\to\mathbb R。$$由于 $V$ 给出速度，所以 $V$ 和 $J=u\cdot V$ 必须是向量函数：$$V(x):\mathbb R^d\to\mathbb R^d，\qquad J(t,x)=u\cdot V:\mathbb R_+\times\mathbb R\to\mathbb R^d。$$（原文此处将 $J$ 的定义域写作 $\mathbb R_+\times\mathbb R$，照录；按上下文应为 $\mathbb R_+\times\mathbb R^d$。）

观察 (1.3) 的左端，$\partial_tu$ 取值于 $\mathbb R$，因此微分算子必须把 $J(t,x)$ 变成一个从 $\mathbb R^d$ 映到 $\mathbb R$ 的函数。唯一这样的算子是作用在向量函数 $f=(f_1,\ldots,f_d)$ 上的散度算子 $\nabla\cdot$：$$\nabla\cdot f=\nabla\cdot(f_1,\ldots,f_d):=\sum_{i=1}^d\frac{\partial f_i}{\partial x_i}。$$因此，在任意维数 $d>1$ 下，对 (1.3) 的合理推广是$$\partial_tu+\nabla\cdot\bigl(uV(u)\bigr)=0，\tag{1.4}$$其中 $u:\mathbb R_+\times\mathbb R^d\to\mathbb R$ 是未知函数，而 $V:\mathbb R\to\mathbb R^d$ 是依赖于模型的给定函数。

下面利用质量守恒给出严格推导。关键工具是散度定理（Divergence Theorem）。

**定理 1.1**：设 $\Omega\subset\mathbb R^d$ 是边界分段为 $C^1$ 的域，$F:\overline{\Omega}\to\mathbb R^d$ 是 $C^1$ 函数，则$$\int_{\partial\Omega}F\cdot\vec n\,dS=\int_\Omega\nabla\cdot F\,dx，\tag{1.5}$$其中 $dS$ 表示 $\partial\Omega$ 上的面积元，$\vec n$ 是 $\partial\Omega$ 上向外的单位法向量。

定理 1.1 也称为斯托克斯公式（Stokes formula），或者简单地称为分部积分（integration by parts），因为从右向左看，它去掉了一个微分算子。

**注 1.1**：向量分析在 1.1 节余下部分中十分重要。若想以更直观的方式复习或学习向量分析，一本很好的书是 [2, 第 2–5 章]；它也是 1.1.6 节的优秀参考书。

现在设 $\Omega$ 是 $\mathbb R^d$ 中任意的 $C^1$-域。$\Omega$ 中的总质量为 $\int_\Omega u(t,x)\,dx$。根据质量守恒，总质量的变化率来自质量穿过边界的通量。因此有$$\frac{d}{dt}\int_\Omega u(t,x)\,dx=-\int_{\partial\Omega} J\cdot\vec n\,dS。$$（原文右端积分下标为 $\Omega$，与边界通量的叙述不一致，此处保留原式。）

我们再次检查右端的符号：如果某点处通量的方向与边界相切，即 $J\cdot\vec n=0$，则没有质量从该点逸出，这说明了被积函数的形式是合理的。另一方面，如果通量 $J$ 指向外部，并且与 $\vec n$ 同向，那么质量会减少，因此右端带有负号。

假设 $u$ 足够光滑，从而可以在左端交换求导和积分的次序。对右端应用定理 1.1，得到$$\int_\Omega(\partial_tu+\nabla\cdot J)\,dx=0。$$由于这对任意的 $C^1$-域都成立，由下面的引理 1.2 得$$\partial_tu+\nabla\cdot J=0，\qquad\forall(t,x)。\tag{1.6}$$代入 $J=uV(u)$，便得到 (1.4)。

**引理 1.2**：

- 如果 $f\in C(\mathbb R^d)$，并且对任意矩形 $\Omega\subset\mathbb R^d$ 都有 $\int_\Omega f(x)\,dx=0$，则 $f\equiv0$。
- 如果 $f\in L^1_{\mathrm{loc}}(\mathbb R^d)$，并且对任意矩形 $\Omega\subset\mathbb R^d$ 都有 $\int_\Omega f(x)\,dx=0$，则 $f=0$ 几乎处处成立。（原文如此；$f$ 的定义域与积分域维数不一致。）

我们将在第 2 节看到，无论初始条件多么光滑，输运方程都可能产生奇异性。因此，(1.4) 不一定对每一点成立，但至少可以肯定它几乎处处成立。我们将在第 7 节回到输运方程，并进行更详细的讨论。

### 1.1.2 热方程

在 (1.6) 中，可以把 $u$ 解释为温度，把 $J$ 解释为热通量；此时 (1.6) 源于能量守恒（conservation of energy），这也得到了焦耳实验的证实。为了闭合方程，需要建立 $J$ 与 $u$ 的关系。傅里叶定律（Fourier’s law）表明，热通量与温度场的负梯度成正比，即$$J=-c\nabla u，$$其中常数 $c$ 表示热导率（thermal conductivity）。这里，梯度算子 $\nabla$ 定义为$$(\nabla f)(x_1,\ldots,x_d)=\bigl(\partial_{x_1}f(x_1,\ldots,x_d),\ldots,\partial_{x_d}f(x_1,\ldots,x_d)\bigr)。$$与 (1.6) 结合，得到$$\partial_tu=-\nabla\cdot(-c\nabla u)=c\sum_{i=1}^d\partial_{x_ix_i}u=:c\Delta u。\tag{1.7}$$（原文此处的求和项未写系数 $c$，而末项写作 $c\Delta u$；照录原式。）

算子 $\Delta$ 称为拉普拉斯算子。(1.7) 称为热方程（heat equation）。下面令 $c=1$，因为通过改变单位，这个物理常数总可以被消去。

热方程也刻画扩散（diffusion）现象。令 $u$ 表示流体中某种物质的浓度，它与密度类似。这种物质的粒子可能在外力作用下移动，但即使没有外力，扩散也会使粒子从高浓度区域移向低浓度区域。具体地说，菲克定律（Fick’s law）表明通量 $J$ 与 $u$ 的负梯度成正比，因此扩散同样由热方程刻画。

热方程是二阶偏微分方程，因为其中出现了二阶偏导数。它被分类为抛物型方程（parabolic equation），因为时间导数只有一阶，这类似于抛物线方程（parabola equation）$t=x^2$。

### 1.1.3 波动方程

波动方程描述弹性介质中的波动现象。设 $\Omega$ 是表示一个弹性物体的区域，例如弦、杆或膜。先从简单情形 $\Omega=(a,b)$ 开始。考虑的未知函数 $u(t,x):\mathbb R\times\Omega\to\mathbb R$ 是物体偏离其平衡位置的位移（displacement from the equilibrium position）。由牛顿第二定律（Newton’s second law），有$$\partial_{tt}u(t,x)=F(t,x)，$$其中 $F(t,x)$ 是作用在位置 $x$ 处的力。为了确定这个力，我们使用胡克定律（Hooke’s law）：弹性力与偏离平衡位置的位移成正比，但方向相反，即$$F=-k\Delta L。$$设想在区间 $(x-\Delta x,x)$ 与 $(x,x+\Delta x)$ 上各有一根小弹簧。在 $(t,x)$ 处的合力来自这两根弹簧的弹性力之和。应用胡克定律，得到$$F(t,x)\approx F_1+F_2=-k\bigl(u(t,x)-u(t,x-\Delta x)\bigr)-k\bigl(u(t,x)-u(t,x+\Delta x)\bigr)\approx k(\Delta x)^2\partial_{xx}u(t,x)。$$结合上述各式，并假设当 $\Delta x\to0$ 时 $k(\Delta x)^2\to c$，得到波动方程（wave equation）$$\partial_{tt}u=c\partial_{xx}u。$$在维数 $d>1$ 时，波动方程可以类似地推导，或者直接设为$$\partial_{tt}u=c\Delta u。$$这个方程被分类为双曲型方程（hyperbolic equation），因为时间导数和空间导数都是二阶且符号相反，这类似于双曲线方程（hyperbola equation）$t^2=x^2$。

### 1.1.4 拉普拉斯方程

考虑域 $\Omega$ 中的热方程，边界条件为 $u|_{\partial\Omega}=\phi$，初始条件为 $u|_{t=0}=u_0$。从物理角度看，如果边界上的温度固定，那么最终温度场会达到平衡状态，即存在 $u^*:\Omega\to\mathbb R$，使得当 $t\to\infty$ 时 $u(t,x)\to u^*(x)$；多数时候平衡状态 $u^*$ 是唯一的，因而与 $u_0$ 无关。由于 $v(t,x)=u^*(x)$ 作为平衡状态也满足热方程，得到$$\Delta u^*=0，\qquad u^*|_{\partial\Omega}=\phi。\tag{1.8}$$这称为拉普拉斯方程（Laplace equation）。它被分类为椭圆型方程（elliptic equation），因为所有二阶导数具有相同的符号，这类似于椭圆方程 $ax^2+by^2=1$。

下面说明如何利用变分法（calculus of variation）推导拉普拉斯方程。变分法是得到偏微分方程的有力工具。考虑以下极小化问题：$$\inf_{u|_{\partial\Omega}=\phi}\int_\Omega|\nabla u|^2(x)\,dx=:\inf_{u|_{\partial\Omega}=\phi}I[u]。\tag{1.9}$$方括号 $[\cdot]$ 强调 $I$ 是一个泛函（functional），即“以函数为自变量的函数”。假设 $u^*$ 在 (1.9) 中达到最小值，即$$I[u^*]=\min_{u|_{\partial\Omega}=\phi}I[u]。$$直观地说，$I[u]$ 是对应于温度场 $u$ 的热流的 $L^2$-范数；如果 $L^2$-范数达到最小，温度场就处于平衡状态。

假设 $u^*$ 是极小函数，推导它必须满足的条件。任取 $v\in C_0^\infty(\Omega)$。对 $u^*$ 作扰动：$$u_\varepsilon=u^*+\varepsilon v，\qquad\varepsilon\in\mathbb R。$$由于 $v$ 在 $\partial\Omega$ 上为零，函数 $u_\varepsilon$ 满足边界条件。令 $f(\varepsilon)=I[u_\varepsilon]$。因为 $f$ 在 $\varepsilon=0$ 处达到最小值，只要导数存在，就必须有 $f'(0)=0$。我们不知道 $f$ 是否确实可微，但假设所有函数都足够良好时确实如此，并且有$$0=f'(0)=\left.\frac{d}{d\varepsilon}\right|_{\varepsilon=0}\int_\Omega|\nabla u^*+\varepsilon\nabla v|^2\,dx=2\int_\Omega\nabla u^*\cdot\nabla v\,dx=0$$接下来使用下面有用的分部积分公式。

**引理 1.3**：设 $\Omega$ 是一个 $C^1$-域，且 $u,v\in C^1(\overline\Omega)\cap C^2(\Omega)$。则
$$
\begin{aligned}
\int_\Omega\nabla u\cdot\nabla v\,dx&=-\int_\Omega u\Delta v\,dx+\int_{\partial\Omega}u\frac{\partial v}{\partial n}\,dS \\
\int_\Omega\nabla u\cdot\nabla v\,dx&=-\int_\Omega v\Delta u\,dx+\int_{\partial\Omega}v\frac{\partial u}{\partial n}\,dS\\
\int_\Omega(u\Delta v-v\Delta u)\,dx&=\int_{\partial\Omega}\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)dS
\end{aligned}
$$

**证明**：最后一个恒等式由前两个恒等式相减得到。由于 $u$ 和 $v$ 的角色是对称的，只需证明第一个式子。事实上，考虑向量函数 $F=u\nabla v:\Omega\to\mathbb R^d$。则 $\nabla\cdot F=\nabla u\cdot\nabla v+u\Delta v$，且 $F\cdot\vec n=u\frac{\partial v}{\partial n}$。对 $F$ 应用定理 1.1 即得所需结论。 $\square$

利用引理 1.3，可以继续处理 (1.10)，得到$$0=\int_\Omega\nabla u^*\cdot\nabla v\,dx=-\int_\Omega v\Delta u^*\,dx，\qquad\forall v\in C_0^\infty(\Omega)。\tag{1.14}$$分部积分后没有边界项，因为 $v$ 在边界上为零。由于 (1.14) 对任意 $v\in C_0^\infty(\Omega)$ 成立，由引理 1.2 的一个变体，在假设 $\Delta u^*$ 连续的情况下，有 $\Delta u^*=0$ 处处成立。因此我们再次推导出了拉普拉斯方程。

这个计算也使我们能够形式上将 (1.7) 写成梯度流（gradient flow）：$$\partial_tu=-\nabla E[u]，\qquad E[u]=\frac12\int_\Omega|\nabla u|^2。$$能量泛函 $E[\cdot]$ 为无穷维空间提供了一个景观，而拉普拉斯方程的解正是这个能量景观的临界点。梯度流在许多其他背景下也得到了广泛研究。

> 注: 这里如果$$\left.\frac d{d\varepsilon}E[u+\varepsilon v]\right|_{\varepsilon=0} =\int_\Omega g(x)v(x)\,dx$$对任何 $v$ 总成立, 那么就把 $g$ 称为 $E$ 在 $u$ 处的 $L^2$ 梯度. 而上文已经有$$ \left.\frac{d}{d\varepsilon}E[u+\varepsilon v]\right|_{\varepsilon=0} \overset{(1.10)}{=} \int_\Omega\nabla u\cdot\nabla v\,dx \overset{(1.12)}{=} \int_\Omega(-\Delta u)\,v\,dx. $$因此 $\nabla E[u]=-\Delta u$ .

作为另一个例子，变分问题$$\inf_{u|_{\partial\Omega}=\phi}\int_\Omega\sqrt{1+|\nabla u|^2}\,dx$$导出极小曲面方程（minimal surface equation）。这留作练习。

### 1.1.5 黏性 Burgers 方程与 Navier–Stokes 方程

考虑在 $\mathbb R$ 上运动的粒子的速度场 $u(t,x)$。根据牛顿定律，有$$\text{粒子在 }(t_0,x_0)\text{ 处的加速度}=\text{阻力}+\text{外力}。\tag{1.15}$$首先从速度场表示加速度场。直接猜测 $\partial_tu$ 是错误的，因为不同时间处于位置 $x$ 的粒子并不是同一个粒子。为了得到正确的加速度形式，必须跟踪一个固定粒子。令 $x(t)$ 是经过 $(t_0,x_0)$ 的粒子的轨迹（即 $x(t_0)=x_0$）。根据定义$$\dot x(t)=u\bigl(t,x(t)\bigr)。$$于是$$\ddot x(t)=\frac{d}{dt}u\bigl(t,x(t)\bigr)=\partial_tu+\dot x\cdot\partial_xu=\partial_tu+u\cdot\partial_xu。\tag{1.16}$$这给出了 (1.15) 的左端。

对于右端，首先用 $\partial_{xx}u$ 表示阻力。要理解为什么会出现二阶导数，只需注意，如果 $\partial_{xx}u=0$，那么 $u$ 是线性的，剪切流中就没有摩擦阻力（原文写作 “sheer transform”，疑为 “shear transform”）。最后，用任意函数 $f(t,x)$ 表示外力。综合这些项，得到完整的黏性 Burgers 方程（viscous Burgers equation）：$$\partial_tu+u\partial_xu=\partial_{xx}u+f(t,x)。$$Burgers 方程是“输运项” $u\partial_xu$ 与“扩散项” $\partial_{xx}u$ 的混合。它的多维类似物为$$\partial_tu+(u\cdot\nabla)u=\Delta u+f(t,x)，\qquad u:\mathbb R_+\times\mathbb R^d\to\mathbb R^d。$$一维 Burgers 方程是著名的纳维–斯托克斯方程的一个简化模型。现在我们已经看过足够多的例子，可以理解该方程中大多数项的物理意义，因此下面简要讨论它。不可压缩的纳维–斯托克斯方程是速度场 $u(t,x):\mathbb R_+\times\mathbb R^d\to\mathbb R^d$（$d=2,3$）满足的方程组：$$
\begin{cases}
\partial_tu+u\cdot\nabla u+\nabla p=\nu\Delta u+f，\\
\nabla\cdot u=0。
\end{cases}
$$

这里可以辨认出物质导数项 $\partial_tu+u\cdot\nabla u$，它就是加速度场。其余各项都是力项：压力项 $\nabla p$、黏性项 $\Delta u$ 以及外力 $f$。右端的常数 $\nu$ 是黏性系数（viscosity constant）。如果 $\nu=0$，相应的方程称为欧拉方程（Euler equation）。

“不可压缩”意味着假设流体密度为常数，这由散度为零条件体现。事实上，令 $\rho$ 为密度场，则质量守恒方程给出$$\frac{\partial\rho}{\partial t}+\nabla\cdot(\rho u)=0。$$因此，如果 $\rho$ 为常数，就有 $\nabla\cdot u=0$。

似乎没有关于压力 $p$ 演化的方程。从数学上说，压力项 $\nabla p$ 被定义为使 $\nabla\cdot u=0$ 在动力学过程中保持不变的唯一梯度场。

### 1.1.6 麦克斯韦方程

本节简要介绍描述电磁场的麦克斯韦方程（Maxwell’s equation）。这方面的优秀资料是 [2, 第 1–5 章]。

对于电磁场，基本未知量是电场 $E$ 和磁场 $B$，二者都是 $\mathbb R^3$ 上的向量函数。麦克斯韦方程是由四个方程组成的系统。这四个方程都可以写成微分形式或积分形式，并且分别对应电磁场中的不同定律。

- **高斯定律**：$$\nabla\cdot E=\frac{\rho}{\varepsilon_0},\qquad\text{或}\qquad\int_{\partial\Omega}E\cdot\vec n\,dS=\frac1{\varepsilon_0}\int_\Omega\rho\,dx。$$  这里 $\rho$ 是电荷密度，$\varepsilon_0$ 是物理常数，$\Omega$ 是任意的域。

- **磁学高斯定律**：$$\nabla\cdot B=0，\qquad\text{或}\qquad\int_{\partial\Omega}B\cdot\vec n\,dS。$$（原文此处积分式未写等号及右端的 $0$，照录。）

- **法拉第定律（变化的磁场产生电场）**：$$\nabla\times E=-\frac{\partial B}{\partial t}，\qquad\text{或}\qquad\oint_{\partial\Sigma}E\cdot d\ell=-\int_\Sigma\frac{\partial B}{\partial t}\cdot dA，$$  其中 $\Sigma$ 是任意曲面。

- **安培环路定律（电流产生磁场）**：$$\nabla\times B=\mu_0\left(J+\varepsilon_0\frac{\partial E}{\partial t}\right)，\qquad\text{或}\qquad\oint_{\partial\Sigma}B\cdot d\ell=\int_\Sigma\mu_0\left(J+\varepsilon_0\frac{\partial E}{\partial t}\right)\cdot dA，$$  其中 $J$ 是电流。

众所周知，电磁场会产生电磁波。这一点可以从方程中预言出来。考虑真空情形 $\rho=J\equiv0$。于是$$\nabla\times(\nabla\times E)=\nabla(\nabla\cdot E)-\Delta E=-\Delta E=-\frac{\partial}{\partial t}(\nabla\times B)=-\mu_0\varepsilon_0\frac{\partial^2E}{\partial^2t}，$$（原文最后一项分母写作 $\partial^2t$，此处照录。）

所以 $E$ 满足（向量值）波动方程，其中波速（即光速）为 $c=\sqrt{\mu_0\varepsilon_0}$。（原文如此；这与通常的真空光速公式 $c=1/\sqrt{\mu_0\varepsilon_0}$ 不一致，照录。）对 $B$ 也可以进行类似计算，得到关于 $B$ 的波动方程。注意，$\mu_0$ 和 $\varepsilon_0$ 是麦克斯韦时代就可以测量的物理常数，而光速则是在更晚的时候才测得的。

## 1.2 本课程中的关键问题

本课程的第一部分将聚焦于四个基本偏微分方程（PDE），它们刻画基本的物理现象，也是更复杂偏微分方程的基础组成部分：

- 输运方程：$\partial_tu+\partial_xV(u)=f$；
- 拉普拉斯方程：$\Delta u=f$；
- 热方程：$\partial_tu=\Delta u$；
- 波动方程：$\partial_{tt}u=\Delta u$。

（原文此处将输运方程写作 $\partial_tu+\partial_xV(u)=f$，未含前文通量中的因子 $u$，照录。）

课程的一部分将专门讨论如何利用傅里叶分析、分离变量等技术写出偏微分方程的解。更重要的一部分是发展不依赖解的显式形式的适定性理论。适定性（well-posedness）理论包括三个方面：

- 解的存在性，包括边界条件和初始条件的适当条件，以及正则性要求；
- 解的唯一性；
- 稳定性：解对初始数据和边界数据有多敏感。

要建立严格的适定性理论，必须准确说明解所在的函数空间。一个关键概念是经典解（classical solution），即偏微分方程中出现的所有导数都是连续函数，从而方程可以逐点有意义。当同时出现时间导数和空间导数时，我们用 $C^{\alpha,\beta}$ 表示关于 $t$ 具有 $\alpha$ 阶连续导数、关于空间变量具有 $\beta$ 阶连续导数的函数空间。例如，一阶输运方程的经典解属于 $C^{1,1}$，热方程的经典解属于 $C^{1,2}$，而波动方程的经典解属于 $C^{2,2}$。我们还可能花一些时间讨论如何定义弱解，即对正则性要求更低的解。
