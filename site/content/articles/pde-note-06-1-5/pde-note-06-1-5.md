---
title: Honor PDE 课程讲义 - 6.1-6.5 一阶演化型偏微分方程
date: 2026-09-14
tags:
category: mathematics/analysis-topology/pde-note
order: 16
---

# 6 一阶演化型 PDE*

我们大致遵循 [1，第 7.1 页]。

## 6.1 设置

令 $\Omega$ 是有界域。考虑散度形式的一般椭圆算子$$Lu=-\sum_{i,j=1}^d\bigl(a_{ij}(t,x)u_{x_i}\bigr)_{x_j} +\sum_{i=1}^db_i(t,x)u_{x_i} +c(t,x)，$$其中 $a_{ij}=a_{ji}$。（原文算子此处写作 $+c(t,x)$，没有因子 $u$，与后文双线性型中的 $cuv$ 不一致，照录。）

我们希望建立线性演化型 PDE$$
\begin{cases}
u_t+Lu=f(t,x)，&(t,x)\in\Omega_T，\\
u(t,x)=0，&t>0,\ x\in\partial\Omega，\\
u(0,x)=g(x)，&x\in\Omega
\end{cases}
\tag{6.1}
$$

的解理论。

例如，当 $a_{ij}=\delta_{ij}$ 且 $b=c=0$ 时，$Lu=-\Delta u$，于是（6.1）变为热方程。

**定义 6.1（一致椭圆性）**：如果存在 $\theta>0$，使得矩阵 $A(t,x)=(a_{ij}(t,x))$ 在所有 $(t,x)\in\Omega_T$ 处的最小特征值都至少为 $\theta$，则称 $L$ 是一致椭圆的。等价地，$$\sum_{i,j=1}^da_{ij}(t,x)\xi_i\xi_j \geq\theta|\xi|^2， \qquad\forall(t,x)\in\Omega_T,\quad \xi\in\mathbb{R}^d。$$作出如下假设：

1. $L$ 是一致椭圆的；
2. $a_{ij},b_i,c\in L^\infty(\Omega_T)$；
3. $f\in L^2(\Omega_T)$ 且 $g\in L^2(\Omega)$。

我们把 $u(t,x)$ 看作从 $t\in[0,T]$ 到 $u(t,\cdot)\in H_0^1(\Omega)$ 的映射，其中$$H_0^1(\Omega)=\text{$C_c^\infty(\Omega)$ 的闭包}$$在 $H^1$ 范数下，其中原文将该范数写为$$\|h\|_{H^1}:=\int_\Omega|h(x)|^2+|\nabla h(x)|^2\,dx。$$（原文此处未取平方根，照录。）

粗略地说，它由满足 $h,\nabla h\in L^2(\Omega)$ 且在 $\partial\Omega$ 上为零的函数组成；这意味着边界条件已经编码在函数空间中。

## 6.2 弱解

我们需要一种对正则性要求最低的解概念。暂时假设 $u$ 是光滑的。定义$$[\overline u(t)](x):=u(t,x)，\qquad [\overline f(t)](x):=f(t,x)。$$我们寻找解 $\overline u:[0,T]\to H_0^1(\Omega)$。注意，由富比尼定理，$$f\in L^2(\Omega_T) \Longleftrightarrow \|f\|_{L^2(\Omega_T)}^2 =\int_0^T\|\overline f(t)\|_{L^2(\Omega)}^2\,dt<\infty。$$因此，对几乎处处的 $t$，$\overline f(t)\in L^2(\Omega)$，可以把 $\overline f$ 看成从 $[0,T]$ 到 $L^2(\Omega)$ 的映射。

令 $v\in H_0^1(\Omega)$。使用分部积分，$$\int_\Omega v(x)(u_t+Lu)\,dx =\int_\Omega v(x)f(t,x)\,dx$$变为$$(\overline u',v)_{L^2} +B[\overline u(t),v;t] =(\overline f(t),v)_{L^2}。 \tag{6.2}$$其中$$B[u,v;t] :=\int_\Omega\left[ \sum_{i,j}a_{ij}(t,x)u_{x_i}u_{x_j} +\sum_i b_i(t,x)u_{x_i}v +c(t,x)uv\right]\,dx。$$（原文此处第一项写作 $a_{ij}(t,x)u_{x_i}u_{x_j}$，照录。）

如何以最弱的意义定义（6.2）？为简单起见，假设 $b=c\equiv0$。

对右端的 $(\overline f,v)$，由于 $\overline f(t)\in L^2(\Omega)$ 且 $v\in H_0^1(\Omega)\subset L^2(\Omega)$，其内积是有定义的。

对 $B[u,v;t]$，有$$|B[u,v;t]| \leq\sup a_{ij}\, \|u\|_{H_0^1(\Omega)}\|v\|_{H_0^1(\Omega)}。$$因此需要 $\overline u\in L^2([0,T];H_0^1(\Omega))$。

最后，需要理解对所有 $v\in H_0^1(\Omega)$ 的$$\int_\Omega\varphi(x)v(x)\,dx，\qquad \varphi=\overline u'(t)。$$此时 $\varphi$ 属于 $H_0^1(\Omega)$ 的对偶空间，记为 $[H_0^1(\Omega)]^*=H^{-1}(\Omega)$。

空间 $H^{-1}(\Omega)$ 配备范数$$
\|\varphi\|_{H^{-1}(\Omega)}
=\sup_{\substack{v\in H_0^1\\\|v\|_{H_0^1}=1}}
\langle\varphi,v\rangle。
$$

之后用 $\langle\cdot,\cdot\rangle$ 表示巴拿赫空间与其对偶之间的配对，用 $(\cdot,\cdot)$ 表示 $L^2$ 内积。由（6.2）可知 $\overline u'(t)\in H^{-1}(\Omega)$，因为对 $v\in H_0^1(\Omega)$，$$\langle\overline u'(t),v\rangle \leq\|v\|_{H_0^1} \left(\sup|a_{ij}|\|u\|_{H_0^1} +\|f\|_{L^2}\right)。$$

**定义 6.2**：（6.1）的弱解是函数 $\overline u\in L^2(0,T;H_0^1(\Omega))$，满足 $\overline u'\in L^2(0,T;H^{-1}(\Omega))$，且：

1.（6.2）对几乎处处的 $t\in[0,T]$ 及所有 $v\in H_0^1(\Omega)$ 成立；
2. $\overline u(0)=g$。

下面说明 $\overline u'(t)$ 的含义。由于 $\overline u\in L^2(0,T;H_0^1(\Omega))$，按定义，对几乎处处的 $t\in[0,T]$，$\overline u(t)\in H_0^1(\Omega)\subset L^2(\Omega)\subset H^{-1}(\Omega)$。于是 $\overline u'(t)$ 定义为下列极限（在 $H^{-1}(\Omega)$ 中）：$$\lim_{h\to0}\frac{\overline u(t+h)-\overline u(t)}h。$$下面的引理说明了定义 6.2 中初始条件的意义。

**引理 6.1**：如果 $\overline u\in L^2(0,T;H_0^1(\Omega))$ 且 $\overline u'\in L^2(0,T;H^{-1}(\Omega))$，则 $\overline u\in L^2(0,T;L^2(\Omega))$，且$$\max_{0\leq t\leq T}\|\overline u(t)\|_{L^2} \leq C\left[ \|\overline u\|_{L^2(0,T;H_0^1)} +\|\overline u'\|_{L^2(0,T;H^{-1})}\right]， \tag{6.3}$$其中 $C=C(T)$。

**证明**：首先，对 $\overline u\in C_c^\infty(0,T;H_0^1)$ 且在 $t<-1$ 时满足 $\overline u'(t)\equiv0$，不等式（6.3）成立。事实上，$$
\begin{aligned}
\|\overline u(t)\|_{L^2}^2
&=2\int_{-1}^t
\langle\overline u(s),\overline u'(s)\rangle\,ds\\
&\leq2\int_{-1}^t
\|\overline u(s)\|_{H_0^1}\,
\|\overline u'(s)\|_{H^{-1}}\,ds\\
&\leq\int_{-1}^t\left(
\|\overline u(s)\|_{H_0^1}^2
+\|\overline u'(s)\|_{H^{-1}}^2\right)\,ds\\
&\leq\|\overline u\|_{L^2(0,T;H_0^1)}^2
+\|\overline u'\|_{L^2(0,T;H^{-1})}^2。
\end{aligned}
$$

一般情形下，考虑 $\overline u_\varepsilon=\eta_\varepsilon*\overline u$。由磨光核的性质，$$\overline u_\varepsilon\to\overline u \quad\text{于 }L^2(0,T;H_0^1)\text{ 中且对几乎处处的 }t\in[0,T]\text{ 成立}，$$并且$$\overline u_\varepsilon'\to\overline u' \quad\text{于 }L^2(0,T;H^{-1})\text{ 中且对几乎处处的 }t\in[0,T]\text{ 成立}。$$由（6.3），$\{\overline u_\varepsilon\}_{\varepsilon>0}$ 在 $C(0,T;L^2)$ 中构成 Cauchy 序列。由于 $\overline u_\varepsilon(t)\to\overline u(t)$ 对几乎处处的 $t\in[0,T]$ 成立，该 Cauchy 序列的任意极限点都与 $\overline u$ 除了一个零测集外相同。换言之，可以把 $\overline u$ 视为 $C(0,T;L^2)$ 中的元素。$\square$

## 6.3 弱解的唯一性

**定理 6.2**：当 $g=f=0$ 时，（6.1）的弱解唯一，且 $\overline u\equiv0$。

双线性型 $B$ 满足如下估计。

**引理 6.3**：

1. 存在常数 $M>0$，使得$$|B[u,v;t]| \leq M\|u\|_{H_0^1}\|v\|_{H_0^1}， \qquad\forall t,\quad\forall u,v\in H_0^1(\Omega)；$$

2. 存在常数 $\beta,\gamma>0$，使得$$B[u,u;t] \geq\beta\|u\|_{H_0^1}^2-\gamma\|u\|_{L^2}^2， \qquad\forall t,\quad\forall u\in H_0^1(\Omega)。$$

**证明**：由于 $a,b,c\in L^\infty$ 且 $\|h\|_{L^2}\leq\|h\|_{H_0^1}$，由 Cauchy–Schwarz 不等式，$$
\begin{aligned}
|B[u,v;t]|
&\leq d^2\sup|a_{ij}|\,
\|u\|_{H_0^1}\|v\|_{H_0^1}
+d\sup|b_i|\,
\|u\|_{H_0^1}\|v\|_{L^2}\\
&\quad+\sup|c|\,
\|u\|_{L^2}\|v\|_{L^2}\\
&\leq M\|u\|_{H_0^1}\|v\|_{H_0^1}。
\end{aligned}
$$

这证明了第一部分。

对于第二部分，由庞加莱不等式（定理 4.28），存在 $\delta>0$，使得$$\|\nabla u\|_{L^2}\geq\delta\|u\|_{L^2}， \qquad\forall u\in H_0^1(\Omega)。$$利用 $(a_{ij})$ 的一致椭圆性，$$
\begin{aligned}
B[u,u;t]
&\geq\theta\|\nabla u\|_{L^2}^2
-d\sup|b|\,\|\nabla u\|_{L^2}\|u\|_{L^2}
-\sup|c|\|u\|_{L^2}^2\\
&\geq(\theta-\varepsilon)\|\nabla u\|_{L^2}^2
-\left(\sup|c|+\frac{d\sup|b|}{4\varepsilon}\right)
\|u\|_{L^2}\\
&\geq\beta\|u\|_{H_0^1}^2-\gamma\|u\|_{L^2}^2，
\end{aligned}
$$

（原文第二行此处写作 $\|u\|_{L^2}$，未带平方，照录。）

只要 $\varepsilon>0$ 取得足够小即可。$\square$

**命题 6.4**：如果 $\overline u$ 是（6.1）的弱解，则$$\int_0^T\left[ \langle\overline u'(t),\overline v(t)\rangle +B[\overline u(t),\overline v(t);t]\right]\,dt =\int_0^T(\overline u(t),\overline f(t))_{L^2}\,dt。 \tag{6.4}$$对所有 $\overline v\in L^2(0,T;H_0^1(\Omega))$ 成立。

（原文右端首个函数写作 $\overline u(t)$，与命题中的任意 $\overline v$ 不一致，疑为原文笔误，照录。）

**证明**：由于 $H_0^1(\Omega)$ 是可分的，它具有标准正交基 $\{w_k\}_{k=1}^\infty$。由（6.2），（6.4）对下列函数成立：$$\overline v(t)=h_k(t)w_k$$其中 $h_k\in C_0^\infty(\mathbb{R})$。由线性性，对$$\overline v(t)=\sum_{k=1}^Nh_k(t)w_k，\qquad h_k\in C_0^\infty(\mathbb{R}) \tag{6.5}$$也成立。

记（6.4）左端与右端之差为 $F[\overline v]$。由于形如（6.5）的 $\overline v$ 在 $L^2(0,T;H_0^1)$ 中稠密，且$$|F[\overline v_1]-F[\overline v_2]| \leq C(\overline u,\overline f) \|\overline v_1-\overline v_2\|_{H_0^1(\Omega)}，$$（原文此处对时间依赖的 $\overline v_1-\overline v_2$ 使用 $H_0^1(\Omega)$ 范数，照录。）

结论成立。$\square$

现在证明定理 6.2。

**定理 6.2 的证明**：在（6.4）中取$$\overline v(s)=1_{[0,t]}(s)\overline u(s)，$$得到$$\int_0^t\langle\overline u'(s),\overline u(s)\rangle\,ds +\int_0^tB[\overline u(s),\overline u(s);s]\,ds=0， \qquad\forall t\in[0,T]。$$注意第一项等于 $\frac12\|\overline u(t)\|_{L^2}^2$。由引理 6.3，$$0\geq\|\overline u(t)\|_{L^2}^2 -\gamma\int_0^t\|\overline u(s)\|_{L^2}^2\,ds。$$对 $t\mapsto\|\overline u(t)\|_{L^2}^2$ 应用格朗沃尔不等式，得到 $\overline u(t)\equiv0$。$\square$

## 6.4 线性方程的存在性：伽辽金逼近

令 $\{w_k\}_{k=1}^\infty$ 是 $H_0^1(\Omega)$ 的一组基，并令 $\Omega_m=\operatorname{span}\{w_1,\ldots,w_m\}$。

实际中，这组基可以来自网格逼近、有限元方法或傅里叶级数逼近等。我们希望找到最接近（6.1）解的函数 $\overline u_m\in\Omega_m$，然后令 $m\to\infty$。换言之，$\overline u_m$ 满足（6.1）在 $\Omega_m$ 上的投影：$$\langle\overline u_m',w_j\rangle +B[\overline u_m,w_j;t] =(\overline f,w_j)， \qquad1\leq j\leq m。 \tag{6.6}$$若写成$$\overline u_m(t)=\sum_{k=1}^md_m^k(t)w_k，$$则$$\sum_{k=1}^m(d_m^k)'(t)(w_k,w_j) +\sum_{k=1}^md_m^k(t)B[w_k,w_j;t] =(\overline f,w_j)。$$等价地，向量函数 $\overline d(t)=(d_m^1(t),\ldots,d_m^m(t))^{\mathsf T}$ 满足常微分方程$$A\overline d'+B\overline d=\overline F，\qquad \overline d(0)=g_m=\pi_{\Omega_m}g，$$其中$$A_{ij}=(w_i,w_j)，\qquad B_{ij}=B[w_i,w_j;t]，\qquad F_j(t)=(\overline f(t),w_j)。$$矩阵 $A,B$ 满足 $A^{-1},B\in L^\infty$，并且 $F\in L^2$。左乘 $A^{-1}$，得到$$\overline d'+A^{-1}B\overline d=A^{-1}\overline F。$$这是一个总有解的线性常微分方程。

接下来希望取极限 $\lim_{m\to\infty}\overline u_m$。自然地，我们期待在弱意义下提取极限，因此需要能量估计。

**定理 6.5（能量估计）**：存在与 $m$ 无关的常数 $C$，使得$$\max_{0\leq t\leq T}\|\overline u_m(t)\|_{L^2} +\|\overline u_m\|_{L^2(0,T;H_0^1)} +\|\overline u_m'\|_{L^2(0,T;H^{-1})} \leq C\left[ \|f\|_{L^2(0,T;L^2)}+\|g\|_{L^2}\right]。 \tag{6.7}$$

**证明**：有$$(\overline u_m'(t),\overline u_m(t)) +B[\overline u_m(t),\overline u_m(t);t] =(\overline f(t),\overline u_m(t))。$$由引理 6.3，$$\frac d{dt}\frac12\|\overline u_m(t)\|_{L^2}^2 +\beta\|\overline u_m(t)\|_{H_0^1}^2 \leq\frac12\|\overline f(t)\|_{L^2}^2 +\left(\frac12+\gamma\right) \|\overline u_m(t)\|_{L^2}^2。 \tag{6.8}$$对于（6.7）左端的第一项，令 $\eta(t)=\|\overline u_m(t)\|_{L^2}^2$，$\xi(t)=\|\overline f(t)\|_{L^2}^2$。由（6.8），$$\eta'(t)\leq C_1\eta(t)+C_2\xi(t)。$$因此由格朗沃尔不等式，$$
\begin{aligned}
\eta(t)
&\leq e^{C_1t}\left(\eta(0)+C_2\int_0^t\xi(s)\,ds\right)\\
&\leq e^{C_1t}\left(
\|g\|_{L^2}^2+C_2\|\overline f\|_{L^2(0,T;L^2)}\right)，
\qquad t\in[0,T]。
\end{aligned}
$$

（原文此处 $\|\overline f\|_{L^2(0,T;L^2)}$ 未带平方，此处照录。）

这给出了第一项的上界。

对于第二项，将（6.8）在 $[0,T]$ 上积分，得到$$\beta\|\overline u_m\|_{L^2(0,T;H_0^1)}^2 \leq\frac12\|f\|_{L^2(0,T;L^2)}^2 +C(T+1)\max_{0\leq t\leq T}\|\overline u_m(t)\|_{L^2}^2。$$这给出了第二项的所需上界。

对于第三项，回忆$$\|\overline u_m'(t)\|_{H^{-1}} =\sup\left\{ \langle\overline u_m'(t),v\rangle: v\in H_0^1,\ \|v\|_{H_0^1}\leq1\right\}。$$取 $\|v\|_{H_0^1}\leq1$ 的 $v\in H_0^1$，将其分解为$$v=v_1+v_2，\qquad v_1\in\Omega_m，\quad v_2\in\Omega_m^\perp。$$则 $\|v_1\|_{H_0^1}\leq1$，并且$$
\begin{aligned}
\langle\overline u_m'(t),v\rangle
&=\langle\overline u_m',v_1\rangle\\
&=(\overline f(t),v_1)
-B[\overline u_m(t),v;t]\\
&\leq C\left(\|\overline f(t)\|_{L^2}^2
+\|\overline u_m(t)\|_{H_0^1}^2\right)。
\end{aligned}
$$

（原文此处右端的双线性型中写作 $B[\overline u_m(t),v;t]$，照录。）

所以$$\|\overline u_m'(t)\|_{H^{-1}} \leq C\left(\|\overline f(t)\|_{L^2} +\|\overline u_m(t)\|_{H_0^1}^2\right)。$$（原文前一估计两项均带平方，后一估计仅第一项未平方，照录。）

将两边平方，在 $[0,T]$ 上积分，并使用第二项的估计，即得第三项的所需上界。$\square$

**定理 6.6**：（6.1）存在一个弱解。

**证明**：由能量估计定理 6.5，$\{u_m'\}$ 在 $L^2(0,T;H_0^1(\Omega))$ 中有界，$\{\overline u_m'\}$ 在 $L^2(0,T;H^{-1}(\Omega))$ 中有界。（原文第一处写作 $u_m'$，无上横线；随后极限式则写作 $\overline u_m$ 与 $\overline u_m'$，照录。）由于这两个空间都是可分 Hilbert 空间，由弱紧性（定理 4.27），存在一个仍记为 $\{\overline u_m\}$ 的子列以及函数 $u$，使得$$\overline u_m\rightharpoonup\overline u \quad\text{于 }L^2(0,T;H_0^1)\text{ 中}，\qquad \overline u_m'\rightharpoonup\overline u' \quad\text{于 }L^2(0,T;H^{-1})\text{ 中}。 \tag{6.9}$$令$$\overline v(t)=\sum_{k=1}^Nd^k(t)w_k， \tag{6.10}$$其中 $d^k(t)$ 是光滑函数。则 $\overline v\in C^1(0,T;\Omega_N)$。对 $m\geq N$，由 $u_m$ 的构造，$$\int_0^T\left[ \langle\overline u_m(t),\overline v(t)\rangle +B[\overline u_m(t),\overline v(t);t]\right]\,dt =\int_0^T(\overline f(t),\overline v(t))。 \tag{6.11}$$（原文（6.11）左端第一项未写时间导数，右端积分未写 $dt$；上句中的 $u_m$ 也未加横线，此处均保留原稿记号。）

由（6.9），$$\int_0^T\left[ \langle\overline u'(t),\overline v(t)\rangle +B[\overline u(t),\overline v(t);t]\right]\,dt =\int_0^T(\overline f(t),\overline v(t))\,dt。 \tag{6.12}$$由于形如（6.10）的函数在 $L^2(0,T;H_0^1)$ 中稠密，有$$\langle\overline u',\overline v\rangle+B[\overline u,\overline v;t] =(\overline f,\overline v)，\qquad\text{对几乎处处的 }t\in[0,T]。$$为了证明 $\overline u$ 是弱解，还需验证 $\overline u(0)=g$。在（6.12）中取 $\overline v\in C^1(0,T;H_0^1)$，$\overline v(T)=0$，并对 $t$ 分部积分，得到$$\int_0^T\left[ -\langle\overline u,\overline v'\rangle +B[\overline u,\overline v;t]\right]\,dt =\int_0^T(\overline f,\overline v)\,dt +\langle\overline u(0),\overline v(0)\rangle。$$另一方面，由（6.11）可得$$\int_0^T\left[ -\langle\overline u_m,\overline v'\rangle +B[\overline u_m,\overline v;t]\right]\,dt =\int_0^T(\overline f,\overline v)\,dt +(\overline u_m(0),\overline v(0))。$$令 $m\to\infty$，并使用弱收敛（6.9），得到$$(\overline u(0),\overline v(0)) =(g,\overline v(0))。$$由于这对所有 $\overline v(0)$ 都成立，必有 $\overline u(0)=g$。证明完成。$\square$

## 6.5 非线性方程的存在性：不动点方法

本节考虑非线性系统$$
\begin{cases}
u_t=-Lu+f(u)，\\
u(0,x)=g(x)\in L^2(\Omega)，&x\in\Omega，\\
u(t,x)=0，&x\in\partial\Omega，
\end{cases}
\tag{6.13}
$$

其中$$Lu=-\sum_{i,j}(a_{ij}(x)u_{x_i})_{x_j}，$$并且 $f:\mathbb{R}\to\mathbb{R}$ 是利普希茨函数，利普希茨常数为 $L$。

将使用的工具是巴拿赫不动点定理。

**定理 6.7（巴拿赫不动点定理）**：设 $X$ 是巴拿赫空间（完备的赋范线性空间），$A:X\to X$ 是一个可能非线性的算子，满足$$\|A[u]-A[\widetilde u]\| \leq\gamma\|u-\widetilde u\|， \qquad\forall u,\widetilde u\in X，$$其中 $\gamma<1$。则 $A$ 有唯一不动点，即方程 $Au=u$ 有唯一解。

**证明**：取任意 $u_0\in X$。由于$$
\begin{aligned}
\|A^n[u_0]-A^{n+m}[u_0]\|
&\leq(\gamma^n+\gamma^{n+1}+\cdots+\gamma^{n+m})
\|A[u_0]-u_0\|\\
&\leq C\gamma^n\|A[u_0]-u_0\|，
\end{aligned}
$$

所以 $\{A^n[u_0]\}$ 是 $X$ 中的 Cauchy 序列。由于 $X$ 是完备度量空间，存在 $u$ 使得 $A^n[u_0]\to u$，从而由连续性，$$u=\lim_{n\to\infty}A[A^n[u_0]] =A\left[\lim_{n\to\infty}A^n[u]\right] =A[u]。$$（原文此处第二个极限中的迭代对象写作 $u$，而非 $u_0$，照录。）

唯一性由压缩不等式直接推出：若 $Au=u$ 且 $A\widetilde u=\widetilde u$，则 $\|u-\widetilde u\|\leq\gamma\|u-\widetilde u\|$，故 $u=\widetilde u$。（原文未展开这一步。）

$\square$

作为经典应用，考虑常微分方程$$\dot x(t)=f(t,x)，\qquad x(0)=a，$$其中 $f$ 有界且关于 $x$ 满足利普希茨条件。空间 $X=C[0,T]\cap\{x(0)=a\}$ 在最大范数下是巴拿赫空间。令$$A[x](t)=\int_0^tf(s,x(s))\,ds。$$则$$
\begin{aligned}
|A[x](t)-A[\widetilde x](t)|
&\leq\int_0^T|f(s,x(s))-f(s,\widetilde x(s))|\,ds\\
&\leq LT\sup_{0\leq s\leq T}|x(s)-\widetilde x(s)|。
\end{aligned}
$$

因此$$\|A[x]-A[\widetilde x]\| \leq LT\|x-\widetilde x\|。$$取 $T<1/L$ 并应用定理 6.7，得到 $[0,T]$ 上的 ODE 解。在 $[T,2T]$、$[2T,3T]$ 等区间上迭代这一过程，便得到关于 $t$ 的全局存在性。

现在应用定理 6.7，得到（6.13）的弱解。

**证明**：取 $X=C(0,T;L^2(\Omega))$，令 $w=A[u]$ 是下列问题的弱解。（原文此处写作 $C(0,T;L^2(\Omega))$。）$$w_t=-Lw+f(u)，\qquad w(0)=g，$$使得 $w\in L_t^2H_0^1$，$w'\in L_t^2H^{-1}$。

为了应用定理 6.6，首先需要验证：当 $u\in C_tL_x^2$ 时，$h(t,x)=f(u(t,x))\in L_t^2L_x^2$。

事实上，由利普希茨连续性，不妨设对某个常数 $C$，$$|f(z)|^2\leq C(1+z^2)。$$于是$$
\begin{aligned}
\int_0^T\int_\Omega h^2(t,x)\,dx\,dt
&=\int_0^T\int_\Omega f^2(u(t,x))\,dx\,dt\\
&\leq\int_0^T\int_\Omega C(1+u^2(t,x))\,dx\,dt\\
&\leq C(1+\|u\|_{L_t^2L_x^2}^2)。
\end{aligned}
$$

接下来，为了应用定理 6.7，需要证明当 $T$ 足够小时，映射 $u\mapsto w=A[u]$ 是压缩映射。令 $w_1=A[u]$，$w_2=A[\widetilde u]$。根据弱解的定义，对所有 $v\in H_0^1(\Omega)$，$$\langle\overline w_1'-\overline w_2',v\rangle +B[\overline w_1-\overline w_2,v] =\bigl(f(u)-f(\widetilde u),v\bigr)。$$令 $z=\overline w_1-\overline w_2$。类似命题 6.4 的论证，得到$$
\begin{aligned}
\frac d{dt}\|\overline w_1-\overline w_2\|_{L^2}^2
+\beta\|\overline w_1-\overline w_2\|_{H_0^1}^2
&\leq L\|u-\widetilde u\|_{L^2}
\|\overline w_1-\overline w_2\|_{L^2}\\
&\leq\frac{L}{4\varepsilon}\|u-\widetilde u\|_{L^2}^2
+\varepsilon L\|\overline w_1-\overline w_2\|_{L^2}^2\\
&\leq\frac{L}{4\varepsilon}\|u-\widetilde u\|_{L^2}^2
+\varepsilon L\delta
\|\overline w_1-\overline w_2\|_{H_0^1}^2，
\end{aligned}
$$

其中 $\delta$ 是 $\Omega$ 中庞加莱不等式的常数。选取足够小的 $\varepsilon$，使得 $\varepsilon L\delta\leq\theta$，于是（原文此处用 $\theta$ 作吸收条件，但左端待吸收项前的系数是 $\beta$，两处常数不一致，照录。）$$\frac d{dt}\|\overline w_1-\overline w_2\|_{L^2}^2 \leq\frac{L}{4\varepsilon}\|u-\widetilde u\|_{L^2}^2。$$在 $[0,t]$ 上积分，得到$$\|\overline w_1(t)-\overline w_2(t)\|_{L^2}^2 \leq\frac{LT}{4\varepsilon}\|u-\widetilde u\|_X^2， \qquad\forall t\in[0,T]。$$如果 $LT/(4\varepsilon)<1$，则 $u\mapsto w=A[u]$ 是压缩映射。特别地，存在一个解 $u=A[u]$，其定义至少延续到时间 $T_1=L/(8\varepsilon)$。（原文如此给出 $T_1$；但由前述压缩条件，$T$ 应取足够小，所写的 $L/(8\varepsilon)$ 与该条件不相符。）

由于 $u$ 是截至 $T_1$ 的弱解，有 $u\in L^2(0,T;H_0^1)$（原文此处确实写作 $L^2(0,T;H_0^1)$，照录），所以对几乎处处的 $t\leq T_1$，$\|\overline u(t)\|_{H_0^1}<\infty$。特别地，存在 $t_0\in[T_1/2,T_1]$，使得 $\|\overline u(t_0)\|_{H_0^1}<\infty$。以 $\overline u(t_0)$ 作为初始条件，可以在 $[T_1/2,3T_1/2]$ 上得到解。不断迭代这一论证，得到对所有时间都存在的解。$\square$
