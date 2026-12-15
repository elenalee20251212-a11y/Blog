---
title: Honor PDE 课程讲义 - 4.7-4.8.3 一般域上的格林函数与狄利克雷原理
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 12
---

# 4.7 一般域上的格林函数

我们使用定理 4.24 求格林函数。

取 $y\in\Omega$。回顾格林函数 $G(x,y)$ 满足$$
\begin{cases}
-\Delta_xG(x,y)=\delta(x-y)，&x\in\Omega，\\
G(x,y)=0，&x\in\partial\Omega。
\end{cases}
\tag{4.18}
$$

项 $\delta(x-y)$ 是奇异的，因而带来了困难。我们先使用基本解将其消去。回顾基本解 $\Phi(x-y)$ 满足$$-\Delta_x\Phi(x-y)=\delta(x-y)，$$这里的等式是在如下意义下成立的：对任意有界连续函数 $f$，都有 $-\Delta(\Phi*f)=f$。

为了寻找格林函数，写成 $G(x,y)=\Phi(x-y)-v(y)$，并寻找满足$$
\begin{cases}
\Delta v(x)=0，&x\in\Omega，\\
v(x)=\Phi(x-y)，&x\in\partial\Omega
\end{cases}
\tag{4.19}
$$

的 $v$。由叠加原理，所得的 $G$ 就是（4.18）的解。（原文此处写作 $v(y)$，下文又写作 $v(x)$，照录其记号变化。）

利用 $\Phi$ 的显式表达式，以及 $y\in\Omega$ 时 $\operatorname{dist}(y,\partial\Omega)>0$，可知（4.19）中的边界条件属于 $C(\partial\Omega)$。因此佩龙方法适用，并且存在经典解$$v\in C^\infty(\Omega)\cap C(\overline\Omega)$$满足（4.19）。

由于 $G(x,y)=\Phi(x-y)-v(x)$ 且 $\Phi(x-y)$ 在 $x\neq y$ 时光滑，立即得到 $G(\cdot,y)\in C^\infty(\Omega\setminus\{y\})$。由方程（4.18）和定理 4.5，格林函数是对称的，即 $G(x,y)=G(y,x)$，因此 $G(x,y)\in C^\infty(\Omega^2\setminus\{x=y\})$。

利用格林函数，可以求解泊松方程$$
\begin{cases}
-\Delta u=f，&x\in\Omega，\\
u=0，&x\in\partial\Omega，
\end{cases}
\tag{4.20}
$$

其解为$$u(x)=\int_\Omega G(x,y)f(y)\,dy，$$只要源项 $f$ 足够良好，使得上面的积分有意义；例如可以取 $f\in C(\Omega)\cap L^\infty(\Omega)$。

# 4.8 狄利克雷原理

本节介绍另一种求解泊松方程的方法。令泛函 $I$ 从 $X_g:=g+C_0^2(\Omega)$ 映射到 $\mathbb{R}$，定义为$$I[u]:=\int_\Omega\left(\frac12|\nabla u|^2-fu\right)， \tag{4.21}$$其中 $f\in C(\Omega)\cap L^2(\Omega)$，$g\in C(\partial\Omega)$。假设存在一个将 $g$ 延拓到 $C^2(\Omega)\cap C(\overline\Omega)$ 的函数，仍记为 $g$；若 $u-g\in C_0^2(\Omega)$，则称 $u\in X_g$。

这里更仔细地区分 $C_0^k(\Omega)$ 与 $C_c^k(\Omega)$。前者是边界上为零的函数空间，定义为$$C_0^k(\Omega) =\left\{v\in C^k(\Omega):\lim_{x\to\partial\Omega}|v(x)|=0\right\}，$$而后者是具有紧支集的函数空间，定义为$$C_c^k(\Omega) =\left\{v\in C^k(\Omega): \text{存在紧集 }K\subset\text{（原文此处缺少集合）使得 }u=0\text{ 于 }K^c\right\}。$$（原文此处的集合包含关系缺少右端集合，且函数记号写作 $u$，照录。）

这两个空间不同。例如，当 $\Omega=[-1,1]$ 时，函数 $f=|x|-1$ 属于 $C_0^\infty(\Omega)$，但不属于 $C_c^\infty(\Omega)$，因为 $\operatorname{supp}u=[-1,1]\not\subset(-1,1)$。（原文此处写作 $\operatorname{supp}u$，而前文定义的函数记为 $f$，照录。原文还称 $|x|-1\in C_0^\infty(\Omega)$；但该函数在 $x=0$ 不可微，这一光滑性断言有误。）

尽管这个区别在之后并不十分重要，我们现在仍会记住它。

狄利克雷原理（Dirichlet Principle）断言，变分问题$$\inf_{u\in X_g}I[u] \tag{4.22}$$的“极小化子”将对应于泊松方程$$-\Delta u=f\quad\text{于 }\Omega，\qquad u=g\quad\text{于 }\partial\Omega。 \tag{4.23}$$完全不明显的是，$I[\cdot]$ 在 $X_g$ 中具有极小化子。不过，本节接下来将解释最小化（4.21）为何与（4.23）有关。

首先，$I[\cdot]$ 在 $X_g$ 中有唯一极小化子。（原文紧接着又指出极小化子未必存在，照录其两处表述。）

**证明**：我们声称$$I\left[\frac{u_1+u_2}{2}\right] \leq\frac12I[u_1]+\frac12I[u_2]。 \tag{4.24}$$也就是说，$I[\cdot]$ 在其定义域上是“凸的”。事实上，令 $w=(u_1+u_2)/2$，则$$
\begin{aligned}
\frac12I[u_1]+\frac12I[u_2]-I[w]
&=\int_\Omega\left(
\frac14|\nabla u_1|^2+\frac14|\nabla u_2|^2
-\frac18|\nabla u_1+\nabla u_2|^2\right)\\
&=\int_\Omega\frac18|\nabla u_1-\nabla u_2|^2\geq0。
\end{aligned}
$$

等号仅在 $|\nabla u_1-\nabla u_2|\equiv0$ 时成立，因为一个连续的非负函数积分为 $0$。又由于 $u_1-u_2=0$ 于 $\partial\Omega$，这蕴含 $u_1\equiv u_2$ 于 $\overline\Omega$。

假设 $u_1,u_2$ 都是 $I[\cdot]$ 在 $X_g$ 中的极小化子，即$$I[u_1]=I[u_2]=\inf_{u\in X_g}I[u]。$$由（4.24），有$$I[w]\leq\inf_{u\in X_g}I[u]，$$所以 $w$ 也是极小化子，并且（4.24）取等号。因此 $u_1\equiv u_2$ 于 $\overline\Omega$，唯一性得证。$\square$

其次，如果 $u\in X_g$ 是极小化子，则 $u$ 解（4.23）。

为了建立这一点，需要理解 $I[\cdot]$ 的“导数”，这就是所谓的“变分法”。回忆一下，如果 $C^1$ 函数 $f$ 在 $x_0$ 处取得极小值，那么由 Fermat 引理，$f'(x_0)=0$。因此直观上，如果 $u$ 是 $I$ 的极小化子，那么应有 $\frac{dI[u]}{du}=0$。


但 $\frac{dI}{du}$ 是什么？问题在于 $u\in X_g$，而 $X_g$ 是无限维空间，所以关于 $\mathbb{R}$ 上函数的许多直觉在这里并不适用。先考虑多元函数 $f:\mathbb{R}^d\to\mathbb{R}$。梯度 $\nabla f(x_0)$ 是一个向量，但也可以看作从 $\mathbb{R}^d$ 到 $\mathbb{R}$ 的线性映射，定义为$$\nabla f(x_0)(h)=\nabla f(x_0)\cdot h =\frac{\partial f}{\partial h}(x_0) =\lim_{\varepsilon\to0} \frac{f(x_0+\varepsilon h)-f(x_0)}{\varepsilon}。$$这启发我们在 $X_g$ 上定义某种“方向导数”。

取 $v\in C_0^2(\Omega)$。则对每个 $\varepsilon$，都有 $u+\varepsilon v\in X_g$。函数 $v$ 将充当“方向”。

令 $i(\varepsilon)=I[u+\varepsilon v]$。下面计算 $i'(\varepsilon)$。由于所有函数都光滑，可以交换积分与微分。于是$$
\begin{aligned}
i'(\varepsilon)
&=\int_\Omega\frac{d}{d\varepsilon}
\left[\frac12|\nabla u+\varepsilon\nabla v|^2-f(u+\varepsilon v)\right]\\
&=\int_\Omega\left(\nabla u\cdot\nabla v
+\varepsilon|\nabla v|^2-fv\right)\\
&=\int_\Omega\left(-\Delta u\cdot v
+\varepsilon|\nabla v|^2-fv\right)。
\end{aligned}
$$

最后一步分部积分产生的边界项为 $\int_{\partial\Omega}\frac{\partial u}{\partial n}v$；由于 $v=0$ 于 $\partial\Omega$，该项为 $0$。因此$$i'(0)=\int_\Omega(-\Delta u-f)v。 \tag{4.25}$$量（4.25）称为 $I[\cdot]$ 的一阶变分（first variation；相对于变分 $v$）。$u$ 是 $X_g$ 中极小化子的必要条件是：对每个变分 $v\in C_0^2(\Omega)$，一阶变分都为 $0$。

由于 $-\Delta u-f\in C(\Omega)$，且一阶变分对所有 $v$ 都为 $0$，由下面的引理 4.25，有$$\Delta u(x)+f(x)=0，\qquad\forall x\in\Omega。 \tag{4.26}$$方程（4.26）称为与变分问题（4.25）相联系的 Euler–Lagrange 方程。总而言之，变分问题的极小化子的必要条件是：它满足相应的 Euler–Lagrange 方程。

**引理 4.25**：设 $\varphi\in C(\Omega)$ 满足$$\int_\Omega\varphi(x)v(x)\,dx=0，\qquad \forall v\in C_0^\infty(\Omega)。 \tag{4.27}$$则 $\varphi\equiv0$ 于 $\Omega$。

**证明**：反证。若 $\varphi$ 不恒等于 $0$，不妨设对某个 $x_0\in\Omega$ 有 $\varphi(x_0)>0$。由于 $\Omega$ 是开集且 $\varphi$ 连续，存在 $\varepsilon,\delta>0$，使得 $\varphi(x_0)\geq\varepsilon$ 于 $B_\delta(x_0)\subset\Omega$。

令$$
\begin{aligned}
v(x)&=\delta^{-d}\eta\left(\delta^{-1}(x-x_0)\right),\\
\eta(x)&=
\begin{cases}
e^{-\frac1{1-|x|^2}}，&|x|<1，\\
0，&|x|\geq1。
\end{cases}
\end{aligned}
\tag{4.28}
$$

则$$
\begin{aligned}
\int_\Omega\varphi(x)v(x)\,dx
&\geq\varepsilon\int_{B_\delta(x_0)}
\delta^{-d}\eta\left(\delta^{-1}(x-x_0)\right)\,dx\\
&=\varepsilon\int_{B_1(0)}
e^{-\frac1{1-|y|^2}}\,dy>0，
\tag{4.29}
\end{aligned}
$$

这与（4.27）矛盾。$\square$

然而，变分问题（4.22）未必有极小化子；即使极小化子存在，它也可能不在 $X_g$ 中，因为从 $I[\cdot]$ 的表达式看，其定义至多需要 $C^1$ 可微，而不是 $C^2$ 可微。

作为例子，考虑变分问题$$\inf\left\{ \int_0^1\left((\partial_xu)^2-1\right)^2\,dx: u\in C^1[0,1]，\ u(0)=a，\ u(1)=b \right\}， \qquad a<b<a+1。 \tag{4.30}$$由于 $a\leq b<a+1$，函数$$
v(x)=
\begin{cases}
x+a，&0\leq x<\dfrac{b+1-a}{2}，\\
b+(1-x)，&\dfrac{b+1-a}{2}\leq x\leq1
\end{cases}
\tag{4.31}
$$

是良定义的，并在（4.30）中取得最小可能的下确界 $0$，但它在 $x=x_0:=\frac{b+1-a}{2}$ 处不是 $C^1$ 的。不过，我们可以在 $x_0$ 的任意小邻域内修改 $v$，使所得函数属于 $C^1$，且使（4.30）任意接近 $0$。另一方面，如果 $u\in C^1$ 且斜率只取 $\pm1$，那么由导数的连续性，$\partial_xu\equiv1$ 或 $\partial_xu\equiv-1$，所以它不可能满足（4.30）的边界条件。综合这些事实，可以说（4.30）没有 $C^1$ 极小化子。

但是，如果把分段 $C^1$ 函数加入（4.30）的定义域，极小化子将不唯一，因为存在无穷多个斜率为 $\pm1$、连接 $(0,a)$ 和 $(1,b)$ 的折线。

## 4.8.1 弱导数与弱解

回到（4.22)。由下确界的定义，存在序列 $(u_n)\subset X_g$，使得 $I[u_n]\longrightarrow\inf I[u]$；这样的序列称为“极小化序列”。我们希望极小化序列存在某个极限点 $u_*$。然而，正如（4.30）所示，由于连续导数的缺失，极限点 $u_*$ 可能落在泛函原定义域之外。

为克服上述问题，需要推广导数和解的概念。这通过引入弱导数（weak derivative）和弱解来完成。

回忆多重指标下的导数记号：$$D^\alpha f:=\partial_{x_1}^{\alpha_1}\cdots\partial_{x_d}^{\alpha_d}f， \qquad \alpha=(\alpha_1,\alpha_2,\ldots,\alpha_d)。$$还记得，$L^1_{\mathrm{loc}}(\Omega)$ 是在任意紧集 $K\subset\Omega$ 上绝对可积的函数空间。例如，$x^{-1}$ 属于 $L^1_{\mathrm{loc}}(0,1)$，但不属于 $L^1_{\mathrm{loc}}(-1,1)$。

令 $u,v\in L^1_{\mathrm{loc}}(\Omega)$。如果对所有 $\varphi\in C_c^\infty(\Omega)$ 都有$$\int_\Omega\varphi v =(-1)^{|\alpha|}\int_\Omega(D^\alpha\varphi)u， \tag{4.32}$$则称 $v=D^\alpha u$ 在弱意义下成立，或称 $v$ 是 $u$ 的 $\alpha$ 阶弱导数。

如果 $v$ 是 $u$ 的经典导数，那么（4.16）就是分部积分（因为 $\varphi$ 在边界处为零），这说明了上述定义的动机。（原文此处引用（4.16），照录。）对于泊松方程（4.23），如果 $-\Delta u=f$ 在弱意义下成立，即$$\int_\Omega(\Delta\varphi)u+\varphi f=0，\qquad \forall\varphi\in C_c^\infty(\Omega)，$$则称 $u$ 是弱解。

作为例子，令 $u(x)=|x|\in L^1_{\mathrm{loc}}(\mathbb{R})$。则$$
u'(x)=
\begin{cases}
1，&x>0，\\
-1，&x<0
\end{cases}
$$

是 $u$ 的一阶弱导数。

但是，$u'$ 不能在弱意义下进一步求导。否则，设 $v=u'$，则对每个 $\varphi\in C_0^\infty(\mathbb{R})$，$$\int_{\mathbb{R}}\varphi(x)v(x)\,dx =-\int_{\mathbb{R}}\varphi'(x)u'(x)\,dx。 \tag{4.33}$$给定 $a<b$ 和任意 $n\geq1$，不难构造 $\varphi_n\in C_c^\infty(\mathbb{R})$，使得$$
\varphi_n(x)
\begin{cases}
=0，&x\notin(a,b)，\\
=1，&x\in[a+1/n,b-1/n]，\\
\in(0,1)，&\text{其他情形}。
\end{cases}
$$

函数 $\varphi_n$ 将逼近区间 $(a,b)$ 的示性函数 $1_{(a,b)}$。在（4.33）中取 $\varphi=\varphi_n$ 并令 $n\to\infty$，得到$$
\begin{aligned}
\int_a^bv(x)\,dx
&=-\lim_{n\to\infty}\int_a^{a+1/n}\varphi_n'(x)u'(x)\,dx
+\lim_{n\to\infty}\int_{b-1/n}^b\varphi_n'(x)u'(x)\,dx\\
&=u'(b)-u'(a)。
\tag{4.34}
\end{aligned}
$$

现在取 $(a,b)=(-\varepsilon,\varepsilon)$，再令 $\varepsilon\to0$。一方面，（4.34）的右端为 $1-(-1)=2$；另一方面，由于 $|1_{(-\varepsilon,\varepsilon)}v|\leq|v|$ 且 $v$ 局部可积，依据支配收敛定理，$$
\begin{aligned}
\lim_{\varepsilon\to0^+}\int_{-\varepsilon}^{\varepsilon}v(x)\,dx
&=\lim_{\varepsilon\to0^+}\int_{\mathbb{R}}
1_{(-\varepsilon,\varepsilon)}(x)v(x)\,dx\\
&=\int_{\mathbb{R}}\lim_{\varepsilon\to0^+}
1_{(-\varepsilon,\varepsilon)}(x)v(x)\,dx\\
&=\int_{\mathbb{R}}0\,dx=0。
\end{aligned}
$$

这就产生了矛盾。

在 PDE 理论中，弱解允许我们更灵活地得到解；之后还可以使用其他方法证明所得解具有所需的光滑性，从而弱解成为经典解。这两个部分依赖不同的工具。本讲义将重点放在存在性部分。下面的结果给出了后一个部分的一个例子。

**命题 4.26**：如果 $\Delta u=0$ 在弱意义下成立，则 $u$ 是调和函数，并且 $u\in C^\infty$。

**证明**：令 $\eta_\varepsilon\in C^\infty(\mathbb{R}^d)$ 是标准光滑化核（mollifier）。我们将使用 $(\eta_\varepsilon)$ 也是一个逼近单位这一事实，即对任意 $f\in L^1_{\mathrm{loc}}$，有 $\eta_\varepsilon*f\to f$ 几乎处处且在 $L^1_{\mathrm{loc}}$ 中成立。

令 $u_\varepsilon=u*\eta_\varepsilon$。则 $u_\varepsilon\in C^\infty$，并且对每个 $\varphi\in C_c^\infty$，$$
\begin{aligned}
\int(D^\alpha\varphi)u_\varepsilon
&=\int D^\alpha\varphi\cdot(u*\eta_\varepsilon)
=\int(D^\alpha\varphi*\eta_\varepsilon)u\\
&=\int D^\alpha(\varphi*\eta_\varepsilon)u\mathrel{=\,=}
(-1)^{|\alpha|}\int(\varphi*\eta_\varepsilon)D^\alpha u\\
&=(-1)^{|\alpha|}\int\varphi\cdot(D^\alpha u*\eta_\varepsilon)，
\end{aligned}
$$

其中使用了 $f(g*h)=(f*h)g$。（原文此处连续印了两个等号，照录。）因此

在弱意义下有 $D^\alpha u_\varepsilon=(D^\alpha u)*\eta_\varepsilon$。但 $u_\varepsilon\in C^\infty$，所以弱导数就是强导数。特别地，$\Delta u_\varepsilon=0$，且 $u_\varepsilon$ 是调和函数。

由定理 4.12，对任意紧集 $K$，存在包含 $K$ 的紧集 $K_1$ 以及依赖于 $K,K_1$ 的常数 $C$，使得$$\sup_K|u_\varepsilon|,\ \sup_K|\nabla u_\varepsilon| \leq C\|u_\varepsilon\|_{L^1(K_1)} \leq C\|u\|_{L^1(K_1)}。$$由于 $u$ 局部可积，$(u_\varepsilon)$ 在 $K$ 上一致有界且等度连续。由 Arzelà–Ascoli 定理，存在子列 $u_{\varepsilon_n}$ 和 $u_*$，使得 $u_{\varepsilon_n}\to u_*$ 在 $K$ 上一致收敛；由于调和函数的平均值性质，极限函数 $u_*$ 也调和。另一方面，序列 $(u_\varepsilon)$ 的唯一可能极限点就是 $u$ 本身。因此 $u$ 是调和函数。$\square$

## 4.8.2 索伯列夫空间与弱收敛

有了弱导数，就可以在尽可能大的定义域上定义泛函（4.22）。这引出了索伯列夫空间（Sobolev spaces）。对 $k\geq0$，定义$$H^k(\Omega) =\{u\in L^1_{\mathrm{loc}}(\Omega):D^\alpha u\in L^2(\Omega)，\ \forall|\alpha|\leq k\}。$$ $H^k(\Omega)$ 上有自然的范数$$\|u\|_{H^k(\Omega)} =\sum_{|\alpha|\leq k}\|D^\alpha u\|_{L^2(\Omega)}。$$在这个范数下，$H^k(\Omega)$ 是完备空间，即每个关于该范数的 Cauchy 序列都在 $H^k(\Omega)$ 中有极限。

接下来尝试在 $H^k(\Omega)$ 上定义边界条件。作为最简单的例子，考虑零边界条件，定义$$H_0^k(\Omega) =\overline{C_c^\infty(\Omega)}^{\|\cdot\|_{H^k(\Omega)}}。 \tag{4.35}$$注意 $C_0^\infty(\Omega)\subset H_0^k(\Omega)$，但（4.35）中还有更多函数。我们说 $u\in g+H_0^k(\Omega)$，如果 $u-g\in H_0^k(\Omega)$，其中 $g\in C^k(\Omega)\cap C(\partial\Omega)$。

当 $f\in L^2(\Omega)$ 且 $g\in C^1(\Omega)\cap C(\partial\Omega)$ 时，（4.21）中的泛函 $I[\cdot]$ 对所有 $u\in g+H_0^1(\Omega)$ 都有意义。对第一项 $|\nabla u|^2$，梯度 $\nabla u$ 是属于 $L^2(\Omega)$ 的弱导数；对第二项，由 Cauchy–Schwarz 不等式，$$\left|\int_\Omega fu\right| \leq\left(\int_\Omega f^2\right)^{1/2} \left(\int_\Omega u^2\right)^{1/2}。$$所以 $u\mapsto\int_\Omega fu$ 是 $L^2(\Omega)\supset g+H_0^1(\Omega)$ 上的线性泛函。

**弱收敛**

接下来的问题是，如何从极小化序列中提取极限点。回忆一下，$(x_n)\subset\mathbb{R}^d$ 有极限点，当且仅当 $x_n$ 有界。也可以说，$K\in\mathbb{R}^d$ 是序列预紧的，当且仅当 $K$ 有界。（原文此处写作 $K\in\mathbb{R}^d$，照录。）自然会期待 $H^k$ 中有类似结果，但不幸的是这是错误的。

作为反例，考虑 $X=L^2(0,2\pi)=H_0^0(0,2\pi)$，$f_n=\frac1{\sqrt\pi}\sin(nx)$。

注意 $f_n$ 是标准正交的，因此当 $n\neq m$ 时，$$
\begin{aligned}
\|f_n-f_m\|^2
&=\int f_n^2-2f_nf_m+f_m^2\\
&=\int f_n^2+\int f_m^2
\equiv2。
\end{aligned}
$$

所以 $(f_n)$ 在 $X$ 中有界，但它没有任何极限点，因为它的每个子列都不是 Cauchy 序列。

称 $u_n$ 在 $H^k(\Omega)$ 中弱收敛到 $u$，记为 $u_n\rightharpoonup u$，如果$$\lim_{n\to\infty}\int_\Omega\varphi D^\alpha u_n =\int_\Omega\varphi D^\alpha u， \qquad\forall\varphi\in C_c^\infty(\Omega)，\quad\forall|\alpha|\leq k，$$关于弱收敛，有如下强有力的结果。

**定理 4.27**：$H^k(\Omega)$ 中的集合关于弱收敛是序列预紧的，当且仅当它关于 $\|\cdot\|_{H^k(\Omega)}$ 范数有界。

在前面的反例中，$f_n\rightharpoonup0$。这由 Riemann–Lebesgue 引理（Riemann–Lebesgue Lemma）得到：对任意 $g\in L^1(\mathbb{R})$，$$\lim_{n\to\infty}\int g(x)\sin(nx)\,dx=0。$$**庞加莱不等式**

回忆 $H_0^1(\Omega)$ 范数为$$\|f\|_{H_0^1(\Omega)}^2 =\int_\Omega\left(|f(x)|^2+|\nabla f(x)|^2\right)\,dx。$$

**定理 4.28**：设 $\Omega$ 有界，$u\in H_0^1(\Omega)$。则存在只依赖于 $\Omega$ 直径的常数 $K$，使得$$\int_\Omega|u(x)|^2\,dx \leq K\int_\Omega|\nabla u|^2\,dx。 \tag{4.36}$$

**证明**：只需对 $u\in C_c^\infty(\Omega)$ 建立（4.36）。事实上，由于 $C_c^\infty(\Omega)$ 在 $H_0^1(\Omega)$ 中稠密，对任意 $u\in H_0^1(\Omega)$，存在 $u_n\in C_c^\infty(\Omega)$，使得 $u_n\to u$ 于 $H_0^1(\Omega)$。于是$$\|u\|_{L^2(\Omega)} =\lim_{n\to\infty}\|u_n\|_{L^2(\Omega)} \leq C\lim_{n\to\infty}\|\nabla u_n\|_{L^2(\Omega)} =C\|\nabla u\|_{L^2(\Omega)}。$$现在设 $u\in C_c^\infty(\Omega)$。不妨设对于某个 $L>0$ 有 $\Omega\subset[0,L]\times\mathbb{R}^{d-1}$。于是 $u$ 存在延拓到 $\mathbb{R}^d$，仍记为 $u$。对 $x_1\in(0,L)$，由 Cauchy–Schwarz 不等式，$$
\begin{aligned}
|u(x_1,x_2,\ldots,x_d)|^2
&=|u(x_1,x_2,\ldots,x_d)-u(0,x_2,\ldots,x_d)|^2\\
&\leq\left[\int_0^{x_1}(\partial_1u)(s,x_2,\ldots,x_d)\,ds\right]^2\\
&\leq\int_0^{x_1}1\,dx\cdot
\int_0^{x_1}|(\partial_1u)(s,x_2,\ldots,x_d)|^2\,ds\\
&\leq L\int_0^L|\nabla u(s,x_2,\ldots,x_d)|^2\,ds。
\end{aligned}
$$

对 $(x_2,\ldots,x_d)\in\mathbb{R}^{d-1}$ 积分，便得到（4.36），其中可取 $K=\sqrt L$。（原文如此给出常数；但由前一行的不等式再对 $x_1\in(0,L)$ 积分，直接得到的是 $\int_\Omega|u|^2\leq L^2\int_\Omega|\nabla u|^2$，因此原文所写 $K=\sqrt L$ 与该推导不一致。）$\square$

回忆我们要解方程（4.23）。令 $g\in C(\partial\Omega)$，$f\in C(\overline\Omega)$，并令 $X_g=g+C_0^2(\Omega)$。可以通过（4.21）定义泛函 $I[u]$。“狄利克雷原理”说，$I[u]$ 在 $X_g$ 中的极小化子将解（4.23）。

像对连续函数所做的那样，我们通过“极小化序列”寻找极小化子。取 $u_n\in X_g$，使得 $I[u_n]\longrightarrow\inf I[\cdot]$。我们希望存在某个 $u_*$，使得$$
\begin{aligned}
u_n&\to u_*，\qquad (4.37a)\\
I[u_n]&\to I[u_*]。\qquad (4.37b)
\end{aligned}
$$

这里有两个问题。

**问题 1。** 序列 $u_n$ 可能在 $X_g$ 中没有极限点，就像变分问题（4.30）一样。这是因为空间 $X_g$ 的限制太强。因此引入弱收敛与弱解的概念。

**问题 2。** 如果 $u_*$ 是弱解，那么 $u_*$ 是经典解吗？在大多数情形下答案是肯定的，但这里略去讨论。我们已经在命题 4.26 中给出了这方面的一个例子。

指出定理 4.27 的一个特殊情形如下。

**命题 4.29**：设 $u_n\in H^1(\Omega)$，满足对某个 $M>0$，$$\int_\Omega\left(|u|^2+|\nabla u|^2\right)\leq M， \qquad\forall n\geq1。$$（原文此处被积函数写作 $u$，未带下标 $n$，照录。）

则存在 $u_*\in H^1(\Omega)$ 以及子列 $(u_{n_k})$，使得 $u_{n_k}\rightharpoonup u_*$ 于 $H^1(\Omega)$ 中，即$$\int_\Omega u_{n_k}v\to\int_\Omega u_*v，\qquad \int_\Omega\partial_{x_i}u_{n_k}v \to\int_\Omega\partial_{x_i}u_*v， \qquad\forall v\in L^2(\Omega)。$$

## 4.8.3 弱解的存在性

由于 $I[\cdot]$ 包含 $\int_\Omega|\nabla u|^2$，不难看出 $I[\cdot]$ 关于 $\|\cdot\|_{H^1}$ 范数连续，即当 $u_n\to u$ 于 $H^1(\Omega)$ 时，$I[u_n]\to I[u]$。但不能期待 $I[\cdot]$ 关于弱收敛连续。为了证明弱极限取得 $I[\cdot]$ 的最小值，我们建立泛函的弱下半连续性（weakly lower semi-continuity）。

**命题 4.30（弱拓扑下的下半连续性）**：如果 $u_m\rightharpoonup u$ 于 $H^1$ 中，则$$\liminf_{m\to\infty}I[u_m]\geq I[u]。$$

**证明**：由于 $u_m\rightharpoonup u$ 于 $L^2$ 中，$$\int u_mf\to\int uf。$$对于另一项，有$$
\begin{aligned}
\int\left(|\nabla u_m|^2-|\nabla u|^2\right)
&=\int\left(
|\nabla u_m-\nabla u|^2
+2\nabla u\cdot(\nabla u_m-\nabla u)\right)\\
&\geq\int2\nabla u\cdot(\nabla u_m-\nabla u)。
\end{aligned}
$$

由于 $\nabla u\in L^2$ 且 $\nabla u_m\rightharpoonup\nabla u$ 于 $L^2$ 中，$$
\begin{aligned}
\liminf_{m\to\infty}\int
\left(|\nabla u_m|^2-|\nabla u|^2\right)
&\geq\lim_{m\to\infty}
\int2\nabla u\cdot(\nabla u_m-\nabla u)\\
&=0。
\end{aligned}
$$

证明完成。$\square$

现在准备证明如下结果。在（4.21）中假设 $f\in L^2(\Omega)$。

**命题 4.31**：$I[\cdot]$ 在 $\widetilde X_g=g+H_0^1(\Omega)$ 中存在一个极小化子。

**证明**：取 $\widetilde X_g$ 中的极小化序列 $u_n$。则对某个 $M>0$，$I[u_n]\leq M$，并令 $v_n=u_n-u_1\in H_0^1(\Omega)$。

为了应用命题 4.29，需要一致地控制 $\|v_n\|_{H^1}$。由庞加莱不等式（定理 4.28），只需控制 $\|\nabla v_n\|_{L^2}$。

下面的 $C$ 表示与 $v_n$ 无关的通用常数，它可以在不同行中取不同的值。我们有$$
\begin{aligned}
I[u_n]
&=\int\left(\frac12|\nabla u_1+\nabla v_n|^2
-f(u_1+v_n)\right)\\
&\geq\frac12\int\left(|\nabla u_1|^2+|\nabla v_n|^2\right)
-\int|\nabla u_1||\nabla v_n|-\int fu_1-\int|f||v_n|\\
&\geq C+\frac12\int|\nabla v_n|^2
-\frac1{2\varepsilon}\int|\nabla u_1|^2
-\frac{\varepsilon}{2}\int|\nabla v_n|^2\\
&\qquad-\frac1{2\varepsilon}\int|f|^2
-\frac{\varepsilon}{2}\int|v_n|^2\\
&\geq C+\left(\frac12-\frac{\varepsilon(1+K)}2\right)
\int|\nabla v_n|^2。
\end{aligned}
$$

第三行使用了 $ab\leq\frac1{2\varepsilon}a^2+\frac{\varepsilon}{2}b^2$；最后一行中的 $K$ 是定理 4.28 中的常数。选取足够小的 $\varepsilon>0$，使得$$\frac12-\frac{\varepsilon(1+K)}2>0，$$便得到$$\int|\nabla v_n|^2 \leq C I[u_n]+1。$$由于 $I[u_n]$ 有一致上界，$\|v_n\|_{H^1}$ 也有一致上界。

由命题 4.29，存在 $v_*$ 以及子列 $v_{n_k}$，使得 $v_{n_k}\rightharpoonup v_*$ 于 $H^1$ 中，从而 $u_{n_k}\rightharpoonup u_1+v_*=:u_*$ 于 $H^1$ 中。

由命题 4.30，$$\liminf_{k\to\infty}I[u_{n_k}]\geq I[u_*]。$$左端是 $\widetilde X_g$ 上 $I[\cdot]$ 的下确界，因此 $I[u_*]$ 取得 $I$ 的最小值。证明完成。$\square$
