---
title: Honor PDE 课程讲义 - 3.3 有界域上的热方程与分离变量
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 6
---

# 3.3 有界域上的热方程与分离变量

本节的部分内容可以在 [6, 第 3.2 页] 找到。

## 3.3.1 动机

考虑线性常微分方程组$$\dot x(t)=Ax(t)。$$假设矩阵 $A\in\mathbb R^{d\times d}$ 可以对角化为 $A=P\Lambda P^{-1}$，则 $y=P^{-1}x$ 满足 $\dot y=\Lambda y(t)$，因此$$y(t)=\bigl(e^{\lambda_i t}y_i(0)\bigr)_{i=1}^d。$$代入可得$$x(t)=[\vec v_1\ \cdots\ \vec v_d]\Lambda[c_1\ \cdots\ c_d]^T =\sum_{i=1}^dc_i e^{\lambda_i t}\vec v_i。$$（原文此处矩阵乘积中的 $\Lambda$ 与下一项的 $e^{\lambda_i t}$ 不一致，照录。）

正如叠加原理所暗示的，如果 $x_i(t)=e^{\lambda_i t}\vec v_i$ 是解，那么它们的线性组合$$\sum_{i=1}^dc_i e^{\lambda_i t}\vec v_i$$也是解。这里 $(\lambda_i,\vec v_i)$ 是矩阵 $A$ 的特征对。

回到热方程 $\partial_tu=\Delta u$。拉普拉斯算子 $\Delta$ 的“特征函数”是什么？我们已经看到$$\Delta e^{2\pi i\xi\cdot x}=-4\pi^2|\xi|^2e^{2\pi i\xi\cdot x}。$$因此，$(-4\pi^2|\xi|^2,e^{2\pi i\xi\cdot x})$ 可以被看作特征对。应用傅里叶变换，热方程的解可以表示为$$u(t,x)=\int\widehat u(t,\xi)e^{2\pi i\xi\cdot x}\,d\xi =\int\widehat u(0,\xi)e^{-4\pi^2|\xi|^2t}e^{2\pi i\xi\cdot x}\,d\xi，$$这与线性常微分方程的解 $\sum_{j=1}^dc_je^{\lambda_jt}\vec v_j$ 类似。

## 3.3.2 拉普拉斯算子的谱理论

将 $(-4\pi^2|\xi|^2,e^{2\pi i\xi\cdot x})$ 视为 $\mathbb R^d$ 上拉普拉斯算子的特征对并不完全准确，因为函数 $x\mapsto e^{2\pi i\xi\cdot x}$ 不属于 $L^2(\mathbb R^d)$，而后者是线性算子谱理论的标准空间。事实上，$\lambda=-4\pi^2|\xi|$ 属于拉普拉斯算子的连续谱（continuous spectrum），而特征对对应于算子的点谱。（原文此处未给 $|\xi|$ 加平方，照录；这与前文特征值公式不一致。）

刻画连续谱的一种方式如下：对任意 $\lambda>0$ 和每个 $\varepsilon>0$，存在 $f_\varepsilon\in L^2(\mathbb R^d)\cap C^2(\mathbb R^d)$，使得$$\|\Delta f_\varepsilon+\lambda f_\varepsilon\|_{L^2}\leq\varepsilon。$$连续谱的出现本质上源于算子的无穷维性质。

然而，有界域上 $\Delta$ 的谱理论要简单得多。作为例子，设 $\Omega$ 是有界的 $C^1$-域，考虑特征值问题$$
\begin{cases}
-\Delta u=\lambda u,&x\in\Omega,\\
\alpha u+\beta\frac{\partial u}{\partial n}=0,&x\in\partial\Omega。
\end{cases}\tag{3.16}
$$

其中 $\alpha,\beta$ 是满足 $\alpha^2+\beta^2>0$ 的常数。如果 $(\lambda,u)$ 满足上述方程，则称其为一个特征对。我们有以下结论。

**定理 3.14**：

1. $-\Delta$ 在 $L^2(\Omega)$ 中是对称的：$(-\Delta u,v)_{L^2}=(u,-\Delta v)_{L^2}$。

2. $-\Delta$ 的所有特征值都是实数；如果 $\alpha,\beta\geq0$，则它们都是非负的。
3. 如果 $(\lambda_1,u)$ 和 $(\lambda_2,v)$ 是两个特征对且 $\lambda_1\neq\lambda_2$，则 $(u,v)_{L^2}=0$。
4. 特征值是可数的；若将它们排列为 $0\leq\lambda_1\leq\lambda_2\leq\cdots$，则 $\lim_{n\to\infty}\lambda_n=\infty$。（原文在未附加 $\alpha,\beta\geq0$ 条件时即从 $0$ 开始排列，与第 2 项的条件限制不一致，照录。）
5. 特征函数 $\{w_k\}$ 构成 $L^2(\Omega)$ 的一组标准正交基。也就是说，对满足边界条件的任意 $f\in L^2(\Omega)$，存在 $c_k$ 使得$$f(x)\overset{L^2}{=}\sum_{k=1}^{\infty}c_kw_k(x)。$$

**注 3.1**：我们将证明前面三项，这与半正定矩阵的谱理论类似。后两项需要泛函分析的更深结果。

关于 $-\Delta$ 的特征值问题，读者可以参见 [6, 定理 3.6] 和 [1, 第 6.5.1 页]。

**证明**：有$$\int_\Omega(u\Delta v-v\Delta u)\,dx =\int_{\partial\Omega}\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)dS。$$由于 $(\alpha,\beta)$ 是线性方程组$$\alpha u+\beta\frac{\partial u}{\partial n} =\alpha v+\beta\frac{\partial v}{\partial n}=0$$的非平凡解，有$$
\det\begin{pmatrix}
u&\dfrac{\partial u}{\partial n}\\
v&\dfrac{\partial v}{\partial n}
\end{pmatrix}
=u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}=0。
$$

这证明了第一项。

设 $(\lambda,u)$ 是一个特征对，则$$\int_\Omega\lambda|u|^2 =\int_\Omega\overline u(-\Delta u) =\int_\Omega(-\Delta\overline u)u =\int_\Omega\overline\lambda|u|^2。$$因此 $\lambda=\overline\lambda$，即 $\lambda\in\mathbb R$。如果 $\alpha,\beta\geq0$，那么在 $\partial\Omega$ 上有 $u\cdot\partial_nu\geq0$（原文如此；但下一行从减去此边界积分得到非负量，符号关系似乎不一致）。因此$$\int_\Omega\lambda|u|^2 =\int_\Omega(-\Delta u)u =\|\nabla u\|^2-\int_{\partial\Omega}u\frac{\partial u}{\partial n}\,dS \geq0。$$所以 $\lambda\geq0$。

令 $(\lambda_1,u)$ 和 $(\lambda_2,v)$ 是满足 $\lambda_1\neq\lambda_2$ 的两个特征对。则$$
\begin{aligned}
\lambda_1\int_\Omega uv
&=\int_\Omega(-\Delta u)v\\
&=\int_\Omega v(-\Delta u)+\int_{\partial\Omega}\left(u\frac{\partial v}{\partial n}-v\frac{\partial u}{\partial n}\right)\\
&=\lambda_2\int_\Omega uv。
\end{aligned}
$$

故 $\int_\Omega uv=0$。 $\square$

## 3.3.3 分离变量

除非域 $\Omega$ 足够简单（例如区间或矩形），否则特征值问题 (3.16) 的精确解很难求得。在这些情形下，定理 3.14 的后两项可以由傅里叶级数理论直接验证。利用特征函数展开求解线性偏微分方程的方法也称为分离变量，通常以另一种形式表述。

我们将说明如何用分离变量求解下列偏微分方程：$$
\begin{cases}
\partial_tu=\partial_{xx}u,&t>0,\ x\in(0,\ell),\\
u(0,x)=\varphi(x),&x\in(0,\ell),\\
-\alpha_1u'(0)+\beta_1u(0)=0,\\
\alpha_2u'(\ell)+\beta_2u(\ell)=0。
\end{cases}\tag{3.17}
$$

这里 $\ell>0$，因此 $\Omega=(0,\ell)$，而 $\alpha_i,\beta_i$ 是常数。

分离变量（separation of variables）通常包括以下步骤。

**步骤 1**：考虑变量 $t,x$ 分离的非平凡解：$$u(t,x)=T(t)X(x)。$$代入方程，得到$$T'(t)X(t)=T(t)X''(x)。$$（原文此处写作 $X(t)$，与分离变量记号不一致，照录。）

因此$$\frac{T'(t)}{T(t)}=\frac{X''(x)}{X(x)}=:-\lambda，$$这是一个常数，因为该表达式分别独立于 $t$ 和 $x$。给定 $\lambda$ 后，$T$ 与 $X$ 满足不同的方程。对于 $T$，有$$T'(t)=-\lambda T(t)。$$对于 $X$，结合边界条件，得到斯图姆–刘维尔问题$$
\begin{cases}
X''(x)+\lambda X(x)=0,&x\in(0,\ell),\\
-\alpha_1X'(0)+\beta_1X(0)=0,\\
\alpha_2X'(\ell)+\beta_2X(\ell)=0。
\end{cases}\tag{3.18}
$$

**步骤 2**：求解斯图姆–刘维尔问题 (3.18)。这是 $(0,\ell)$ 上带给定边界条件的 $\partial_{xx}$ 的特征值问题。记其全部特征对为 $(\lambda_n,X_n)$，并令 $T_n(t)=e^{-\lambda_nt}T_n(0)$。

**步骤 3**：由叠加原理，任意线性组合$$u_n(t,x)=T_n(t)X_n(x)$$都满足方程和边界条件。需要确定一个正确的组合，使初始条件也得到满足。由于 $\{X_n(x)\}$ 是 $L^2(0,\ell)$ 中的一组基，有分解$$\varphi(x)=\sum_{n=1}^{\infty}\varphi_nX_n(x)。$$利用这个分解，(3.17) 的最终解为$$u(t,x)=\sum_{n=1}^{\infty}\varphi_ne^{-\lambda_nt}X_n(x)。$$

## 3.3.4 分离变量：例子

**例 1**：考虑方程$$
\begin{cases}
\partial_tu=\partial_{xx}u,&x\in(0,\ell),\\
u(t,\ell)=u(t,0)=0,\\
u(0,x)=\varphi(x)。
\end{cases}
$$

相应的斯图姆–刘维尔问题为$$X''(x)+\lambda X=0，\qquad X(0)=X(\ell)=0。$$S-L 问题的一般解为$$X(x)=C_1\sin(\sqrt\lambda x)+C_2\cos(\sqrt\lambda x)。$$为满足边界条件，必须有 $C_2=0$ 且 $\sqrt\lambda\,\ell=n\pi$，即 $\lambda=(n\pi/\ell)^2$。因此$$X_n(x)=\sin\frac{n\pi x}{\ell}。$$于是解为$$u(t,x)=\sum_{n=1}^{\infty}c_ne^{-(n\pi/\ell)^2t}\sin\frac{n\pi x}{\ell}。$$常数 $c_n$ 由$$\varphi(x)=\sum_{n=1}^{\infty}c_n\sin\frac{n\pi x}{\ell}$$确定。由傅里叶级数理论，应利用基函数的正交性求出 $c_n$，即$$\int_0^\ell\sin\frac{n\pi x}{\ell}\varphi(x)\,dx =\sum_{m=1}^{\infty}c_m\int_0^\ell\sin\frac{m\pi x}{\ell}\sin\frac{n\pi x}{\ell}\,dx =c_n\frac{\ell}{2}。$$因此$$c_n=\frac2\ell\int_0^\ell\sin\frac{n\pi x}{\ell}\varphi(x)\,dx。$$

**例 2**：考虑方程$$
\begin{cases}
\partial_tu=\partial_{xx}u,&x\in(0,\ell),\\
\partial_xu(t,\ell)=\partial_xu(t,0)=0,\\
u(0,x)=\varphi(x)。
\end{cases}
$$

相应的斯图姆–刘维尔问题为$$X''(x)+\lambda X=0，\qquad X'(0)=X'(\ell)=0。$$S-L 问题的一般解为$$X(x)=C_1\sin(\sqrt\lambda x)+C_2\cos(\sqrt\lambda x)。$$为满足边界条件，必须有 $C_1=0$ 且 $\lambda=(n\pi/\ell)^2$。因此$$X_n(x)=\cos\frac{n\pi x}{\ell}。$$于是$$u(t,x)=\sum_{n=1}^{\infty}c_ne^{-(n\pi/\ell)^2t}\cos\frac{n\pi x}{\ell}。$$（原文该级数从 $n=1$ 起，虽随后定义了 $c_0$，却未将 $n=0$ 项纳入级数，照录。）

常数 $c_n$ 为$$
c_n=
\begin{cases}
\dfrac1\ell\displaystyle\int_0^\ell\varphi(x)\,dx,&n=0,\\
\dfrac2\ell\displaystyle\int_0^\ell\sin\dfrac{n\pi x}{\ell}\varphi(x)\,dx,&n\geq1。
\end{cases}
$$

（原文此处的第二项含 $\sin$，与前述余弦特征函数不一致，照录。）

**例 3**：考虑方程$$
\begin{cases}
\partial_tu=\partial_{xx}u,&x\in(0,\ell),\\
u(t,\ell)=\partial_xu(t,0)=0,\\
u(0,x)=\varphi(x)。
\end{cases}
$$

相应的斯图姆–刘维尔问题为$$X''(x)+\lambda X=0，\qquad X(0)=X'(\ell)=0。$$S-L 问题的一般解为$$X(x)=C_1\sin(\sqrt\lambda x)+C_2\cos(\sqrt\lambda x)。$$为满足边界条件，有 $C_2=0$ 以及$$\sqrt{\lambda}\ell=(n+\tfrac12)\pi \quad\Longrightarrow\quad \lambda_n=\frac{(n+1/2)^2\pi^2}{\ell^2},\qquad n\geq0。$$因此$$X_n(x)=\sin\frac{(n+1/2)\pi x}{\ell}。$$于是解为$$u(t,x)=\sum_{n=0}^{\infty}c_ne^{-((n+1/2)\pi/\ell)^2t} \sin\frac{(n+1/2)\pi x}{\ell}。$$常数 $c_n$ 为$$c_n= \left[\int_0^\ell\sin^2\frac{(n+1/2)\pi x}{\ell}\,dx\right]^{-1} \int_0^\ell\sin\frac{(n+1/2)\pi x}{\ell}\varphi(x)\,dx =\frac2\ell\int_0^\ell\sin\frac{(n+1/2)\pi x}{\ell}\varphi(x)\,dx。$$接下来列出一些可以求解特征值问题的情形：$$
\begin{cases}
-\Delta X_n(x)=\lambda X_n(x),&x\in\Omega,\\
\alpha X_n+\beta\dfrac{\partial X_n}{\partial n}=0,&x\in\partial\Omega。
\end{cases}\tag{3.19}
$$

- $\Omega=[0,2\pi]$（或任意有限区间）：$$X_n(x)=a_n\cos(\sqrt{\lambda_n}x)+b_n\sin(\sqrt{\lambda_n}x) =c_n\sin(\sqrt{\lambda_n}x+\theta_n)。$$

- $\Omega=[0,2\pi]^d$（或任意矩形）：$$X_{\vec n}(\vec x)=\sin(\sqrt{\lambda_{n_1}}x_1+\theta_1)\cdots \sin(\sqrt{\lambda_{n_d}}x_d+\theta_d)，\qquad \vec n=(n_1,\ldots,n_d)。$$  特别地，如果 $X_n$ 在边界上为零，则$$X_{\vec n}(x)=\sin(n_1x_1)\cdots\sin(n_dx_d)。$$

- 周期边界条件 $\Omega=\mathbb T^d$：$$X_{\vec n}(\vec x)=e^{i\vec n\cdot\vec x}，\qquad\vec n\in\mathbb Z^d。$$

  - 二维单位圆盘：$\Omega=B_1(0)\subset\mathbb R^2$。可以在极坐标中使用分离变量寻找特征函数。写成$$X(x)=\psi(r,\theta)=R(r)\Theta(\theta)。$$  且 $\lambda=k^2\geq0$。于是$$
\begin{aligned}
  0&=\Delta\psi(r,\theta)+k^2\psi
  =\partial_{rr}\psi+\frac1r\partial_r\psi+\frac1{r^2}\partial_{\theta\theta}\psi\\
  &=\bigl(R''(r)+r^{-1}R'(r)+k^2R\bigr)\Theta
  +r^{-2}R\Theta''。
  \end{aligned}
$$

  因此$$\frac{r^2R''+rR'+k^2r^2R}{R}=-\frac{\Theta''}{\Theta}=\mu。$$  因为 $\Theta$ 是 $2\pi$-周期的，有 $\Theta(\theta)=e^{in\theta}$，从而 $\mu=n^2$。于是 $R$ 满足$$r^2R''+rR'+(r^2k^2-n^2)R=0。$$  写 $R(r)=J(kr)$，则$$x^2J''(x)+xJ'(x)+(x^2-n^2)J(x)=0，\qquad x=kr。\tag{3.20}$$  (3.20) 的解是按 $m\geq0$ 编号的贝塞尔函数 $J_m(x)$。狄利克雷边界条件要求 $u|_{r=1}=0$，即 $J_m(k)=0$，所以 $k$ 是 $J_m$ 的一个零点。

  对方程 $\Delta u=0$，有 $k=0$，且 $R$ 满足$$r^2R''+rR'=n^2R\quad\Longrightarrow\quad R(r)=r^{|n|}。$$  因此$$u(r,\theta)=\sum_{n=-\infty}^{\infty}a_nr^{|n|}e^{in\theta}。$$

## 3.3.5 非齐次方程与格林函数

**Duhamel 原理**：考虑方程$$
\begin{cases}
\partial_tu=\partial_{xx}u+f,&t>0,\ x\in(0,\ell),\\
u(t,0)=u(t,\ell)=0,&t>0,\\
u(0,x)=\varphi(x),&x\in(0,\ell)。
\end{cases}
$$

为求解它，将 $u(t,\cdot)$、$f(t,\cdot)$ 和 $\varphi(\cdot)$ 在基 $\{\sin(n\pi x/\ell)\}$ 下展开：$$
\begin{aligned}
u(t,x)&=\sum_{n=1}^{\infty}T_n(t)\sin\frac{n\pi x}{\ell},\\
f(t,x)&=\sum_{n=1}^{\infty}f_n(t)\sin\frac{n\pi x}{\ell},\\
\varphi(x)&=\sum_{n=1}^{\infty}\varphi_n\sin\frac{n\pi x}{\ell},
\end{aligned}
$$

其中$$f_n(t)=\frac2\ell\int_0^\ell f(t,y)\sin\frac{n\pi y}{\ell}\,dy，\qquad \varphi_n=\frac2\ell\int_0^\ell\varphi(y)\sin\frac{n\pi y}{\ell}\,dy。$$于是 $T_n(t)$ 满足常微分方程$$T_n'(t)+\left(\frac{n\pi}{\ell}\right)^2T_n(t)=f_n(t)，\qquad T_n(0)=\varphi_n。$$由线性常微分方程理论或 Duhamel 原理，有$$T_n(t)=\varphi_ne^{-(n\pi/\ell)^2t} +\int_0^te^{-(n\pi/\ell)^2(t-s)}f_n(s)\,ds。$$因此$$u(t,x)=\int_0^\ell\varphi(y)G(t;x,y)\,dy +\int_0^t ds\int_0^\ell f(s,y)G(t-s;x,y)\,dy，$$其中$$G(t;x,y)=\frac2\ell\sum_{n=1}^{\infty} \sin\frac{n\pi x}{\ell}\sin\frac{n\pi y}{\ell} e^{-(n\pi/\ell)^2t}。\tag{3.21}$$函数 $G$ 称为格林函数（Green’s function）。若定义$$\Phi(t):h(\cdot)\longmapsto[\Phi(t)h](x) =\int_0^\ell G(t;x,y)h(y)\,dy，$$则上述 Duhamel 原理可重写为$$u(t,\cdot)=\Phi(t)\varphi+\int_0^t\Phi(t-s)f(s,\cdot)\,ds。$$**格林函数**：定义$$
G(t,x;s,y)=
\begin{cases}
G(t-s;x,y),&t>s,\\
0,&t\leq s。
\end{cases}
$$

形式上，格林函数 $G(t,x;s,y)$ 满足$$
\begin{cases}
\partial_tG-\partial_{xx}G=\delta(t-s,y-x),&t>0,\ x\in(0,\ell),\\
u(t,0)=u(t,\ell)=0,&t>0,\\
u(0,x)=0。
\end{cases}
$$

（原文在边界条件和初始条件中仍写作 $u$，而非 $G$，照录。）

格林函数与基本解类似，但前者还满足额外的边界条件。

**格林函数的性质**：利用格林函数的显式形式 (3.21)，我们证明它的一些性质。这些性质对一般域和边界条件仍然成立，但证明会更加困难。

- **对称性**：$G(t,x;s,y)=G(t,y;s,x)$。可以说，$x$ 对 $y$ 的影响与 $y$ 对 $x$ 的影响相同。
- **光滑性**：$G(t,x;s,y)\in C^\infty$，并且$$(\partial_t-\partial_{xx})G=(\partial_s+\partial_{yy})G=0。$$

- **在 $t=0$ 处的奇异性**：存在常数 $C>0$，使得$$|G(t,x;s,y)|\leq\frac C{\sqrt{t-s}}。$$  对于基本解 $G_t(x)=(4\pi t)^{-1/2}e^{-x^2/(4t)}$，同样的估计成立。

**证明**：只需证明$$\frac2\ell\sum_{n=1}^{\infty}e^{-(n\pi/\ell)^2t}\leq\frac C{\sqrt t}。$$事实上，令 $a>0$，有$$
\begin{aligned}
\sum_{n=1}^{\infty}e^{-an^2}
&=\sum_{an^2\leq1}e^{-an^2}+\sum_{an^2>1}e^{-an^2}\\
&\leq\frac1{\sqrt a}+\sum_{n>1/\sqrt a}e^{-n\sqrt a}\\
&\leq\frac1{\sqrt a}+\frac{e^{-1}}{1-e^{-\sqrt a}}
\leq\frac C{\sqrt a},
\end{aligned}
$$

只要 $a<1$。原文此处取 $a=-\pi^2t/\ell^2$（照录；这与前文 $a>0$ 矛盾，疑为原文笔误），并称由此完成证明。 $\square$

**初始条件**：如果 $\varphi\in C^1[0,\ell]$ 且 $\varphi(0)=\varphi(\ell)=0$，则$$\lim_{t\to0+}\int_0^\ell G(t;x,y)\varphi(y)\,dy=\varphi(x)。$$

**证明**：有$$
\begin{aligned}
\int_0^\ell G(t;x,y)\varphi(y)\,dy
&=\int_0^\ell\sum_{n=1}^{\infty}\frac2\ell
\sin\frac{n\pi x}{\ell}\sin\frac{n\pi y}{\ell}
e^{-(n\pi/\ell)^2t}\varphi(y)\,dy\\
&=\sum_{n=1}^{\infty}\frac2\ell\int_0^\ell
\sin\frac{n\pi x}{\ell}\sin\frac{n\pi y}{\ell}\varphi(y)\,dy\\
&=\sum_{n=1}^{\infty}\varphi_n\sin\frac{n\pi x}{\ell}e^{-(n\pi/\ell)^2t}。
\end{aligned}
$$

（原文第二个等号中的积分项未写 $e^{-(n\pi/\ell)^2t}$，照录；下一行恢复该因子。）

可以证明，由于 $\varphi\in C^1$，级数 $\sum_{n=1}^\infty\varphi_n\sin(n\pi x/\ell)$ 收敛，而 $e^{-(n\pi/\ell)^2t}$ 关于 $t$ 单调。由 Abel 判别法，整个级数关于 $t$ 一致收敛，因此$$\lim_{t\to0+}\sum_{n=1}^{\infty}\varphi_n\sin\frac{n\pi x}{\ell}e^{-(n\pi/\ell)^2t} =\sum_{n=1}^{\infty}\varphi_n\sin\frac{n\pi x}{\ell}=\varphi(x)。$$ $\square$

这里只使用了傅里叶级数收敛这一事实。$\varphi$ 绝对连续可能是一个更弱的充分条件。
