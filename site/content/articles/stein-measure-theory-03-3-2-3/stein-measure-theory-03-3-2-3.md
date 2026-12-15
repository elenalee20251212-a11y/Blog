---
title: Real Analysis 第三章 3 函数的可微性：绝对连续与跳跃函数
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 15
---

# 3 微分与积分

## 3 函数的可微性（续）

以上讨论以及前述 Cantor–Lebesgue 函数的例子表明，有界变差的假设能保证函数几乎处处存在导数，却不能保证$$\int_a^bF'(x)\,dx=F(b)-F(a).$$下面将给出一种函数条件，彻底解决如何保证上述等式成立的问题。

### 3.2 绝对连续函数

若函数 $F$ 定义在 $[a,b]$ 上，并且对每个 $\epsilon>0$ 都存在 $\delta>0$，使得$$\sum_{k=1}^{N}|F(b_k)-F(a_k)|<\epsilon\quad\text{只要}\quad\sum_{k=1}^{N}(b_k-a_k)<\delta,$$其中 $(a_k,b_k)$（$k=1,\ldots,N$）是该区间中两两不交的子区间，则称 $F$ 是**绝对连续函数**。对此定义有几点一般性评论。

- 由定义显然可知，绝对连续函数连续，事实上还一致连续。
- 若 $F$ 在有界区间上绝对连续，则它在同一区间上也有界变差。此外，容易看出它的全变差函数连续（事实上也绝对连续）。因此，第一节中将 $F$ 分解为两个单调函数的结果说明，这两个函数都连续。
- 若 $F(x)=\int_a^xf(y)\,dy$，其中 $f$ 可积，则 $F$ 绝对连续。这直接来自第二章命题 1.12 的 (ii)。

最后一条评论表明，若要证明 $\int_a^bF'(x)\,dx=F(b)-F(a)$，绝对连续是对 $F$ 施加的必要条件。

**定理 3.8**：若 $F$ 在 $[a,b]$ 上绝对连续，则 $F'(x)$ 几乎处处存在。此外，若 $F'(x)=0$ 几乎处处，则 $F$ 为常数。

如上所述，绝对连续函数是两个连续单调函数之差，因此由前面已证明的结果，$F'(x)$ 几乎处处存在。要证明 $F'(x)=0$ 几乎处处推出 $F$ 为常数，需要引理 1.2 中覆盖论证的更精细版本。为说明这一点，暂时回到 $d$ 维一般情形。

若球族 $\mathcal B$ 对集合 $E$ 满足：对每个 $x\in E$ 以及任意 $\eta>0$，都有球 $B\in\mathcal B$ 使 $x\in B$ 且 $m(B)<\eta$，则称 $\mathcal B$ 是 $E$ 的 **Vitali 覆盖**。也就是说，每个点都被任意小测度的球覆盖。

**引理 3.9**：设 $E$ 是有限测度集合，$\mathcal B$ 是 $E$ 的 Vitali 覆盖。对任意 $\delta>0$，可在 $\mathcal B$ 中找到有限个两两不交的球 $B_1,\ldots,B_N$，使得$$\sum_{i=1}^{N}m(B_i)\ge m(E)-\delta.$$

*证明*：反复应用初等引理 1.2，逐步覆盖集合 $E$。可不失一般性地取 $\delta$ 充分小，例如 $\delta<m(E)$。令 $\gamma=3^{-d}$。首先选取 $E$ 的一个紧子集 $E'$，使 $m(E')\ge\delta$。由于 $E'$ 紧，可用 $\mathcal B$ 中有限个球覆盖它；再由前述覆盖引理，能从这些球中选出一个两两不交的子族 $B_1,\ldots,B_{N_1}$，满足 $\sum_{i=1}^{N_1}m(B_i)\ge\gamma m(E')\ge\gamma\delta$。

以 $B_1,\ldots,B_{N_1}$ 为初始球列，分两种情形。若 $\sum_{i=1}^{N_1}m(B_i)\ge m(E)-\delta$，取 $N=N_1$ 即得所求。否则令 $E_2=E-\bigcup_{i=1}^{N_1}\overline{B_i}$，则 $m(E_2)>\delta$（因为 $m(\overline{B_i})=m(B_i)$）。重复上述论证：选取 $E_2$ 的紧子集 $E_2'$，使 $m(E_2')\ge\delta$。$\mathcal B$ 中与 $\bigcup_{i=1}^{N_1}B_i$ 不交的球仍覆盖 $E_2$，事实上构成 $E_2$、因而也构成 $E_2'$ 的 Vitali 覆盖。于是能选出有限个两两不交的球 $B_i$（$N_1<i\le N_2$），使得 $\sum_{N_1<i\le N_2}m(B_i)\ge\gamma\delta$。因此 $\sum_{i=1}^{N_2}m(B_i)\ge2\gamma\delta$，且所有 $B_i$ 仍两两不交。

再次判断 $\sum_{i=1}^{N_2}m(B_i)$ 是否至少为 $m(E)-\delta$。若是，则取 $N=N_2$，否则继续上述过程。若经过 $k$ 阶段仍未停止，就得到一列两两不交的球，其测度之和至少为 $k\gamma\delta$。只要 $k\ge(m(E)-\delta)/(\gamma\delta)$，该过程便达到目标。引理得证。$\square$

立即得到以下推论。

**推论 3.10**：可安排对球的选取，使得$$m\left(E-\bigcup_{i=1}^{N}B_i\right)<2\delta.$$

事实上，取开集 $\mathcal O\supset E$，使 $m(\mathcal O-E)<\delta$。由于 $\mathcal B$ 是 $E$ 的 Vitali 覆盖，上述构造中的所有球均可限制为包含在 $\mathcal O$ 内。这样，$(E-\bigcup_{i=1}^{N}B_i)\cup\bigcup_{i=1}^{N}B_i\subset \mathcal O$，且左侧为不交并。因此

$$

\begin{aligned}
m\left(E-\bigcup_{i=1}^{N}B_i\right)
&\le m(\mathcal O)-m\left(\bigcup_{i=1}^{N}B_i\right)\\
&\le m(E)+\delta-(m(E)-\delta)=2\delta.
\end{aligned}
$$

现在回到实直线上的情形。为完成定理证明，只需证明在定理假设下 $F(b)=F(a)$；因为一旦证明这一点，把区间 $[a,b]$ 换成任意子区间即可。令 $E$ 为所有满足 $F'(x)$ 存在且为零的 $x\in(a,b)$ 所成的集合。按假设 $m(E)=b-a$。暂时固定 $\epsilon>0$。由于对每个 $x\in E$ 都有$$\lim_{h\to0}\left|\frac{F(x+h)-F(x)}h\right|=0,$$因此对每个 $\eta>0$，存在包含 $x$ 且包含在 $[a,b]$ 内的开区间 $I_x=(a_x,b_x)$，使得$$|F(b_x)-F(a_x)|\le\epsilon(b_x-a_x), \qquad b_x-a_x<\eta.$$这些区间构成 $E$ 的 Vitali 覆盖。于是由引理，对给定的 $\delta>0$，可选取有限个两两不交的区间 $I_i=(a_i,b_i)$（$1\le i\le N$），使得$$\sum_{i=1}^{N}m(I_i)\ge m(E)-\delta=(b-a)-\delta.\quad (9)$$然而 $|F(b_i)-F(a_i)|\le\epsilon(b_i-a_i)$，对这些不等式求和，因 $I_i$ 两两不交且包含于 $[a,b]$，得到$$\sum_{i=1}^{N}|F(b_i)-F(a_i)|\le\epsilon(b-a).$$

接着考虑 $[a,b]$ 中去掉 $\bigcup_{j=1}^{N}I_j$ 后的补集。它由有限个闭区间 $\bigcup_{k=1}^{M}[\alpha_k,\beta_k]$ 组成，区间总长度不超过 $\delta$，这是由式 (9) 得到的。因此利用 $F$ 的绝对连续性（令 $\delta$ 根据 $\epsilon$ 适当选取），有 $\sum_{k=1}^{M}|F(\beta_k)-F(\alpha_k)|\le\epsilon$。综上，$$|F(b)-F(a)| \le\sum_{i=1}^{N}|F(b_i)-F(a_i)| +\sum_{k=1}^{M}|F(\beta_k)-F(\alpha_k)| \le\epsilon(b-a)+\epsilon.$$由于 $\epsilon>0$ 任意，得到 $F(b)-F(a)=0$，正是所需结论。$\square$

我们全部工作的总结见下一个定理。特别地，它解决了第二个问题，建立微分与积分的互逆关系。

**定理 3.11**：设 $F$ 在 $[a,b]$ 上绝对连续，则 $F'$ 几乎处处存在且可积。此外，$$F(x)-F(a)=\int_a^xF'(y)\,dy\qquad\text{对所有 }a\le x\le b.$$取 $x=b$ 即得 $F(b)-F(a)=\int_a^bF'(y)\,dy$。反过来，若 $f$ 在 $[a,b]$ 上可积，则存在绝对连续函数 $F$，使得 $F'(x)=f(x)$ 几乎处处；事实上，可以取 $F(x)=\int_a^xf(y)\,dy$。

*证明*：由于实值绝对连续函数是两个连续递增函数之差，由推论 3.7 可知 $F'$ 在 $[a,b]$ 上可积。令 $G(x)=\int_a^xF'(y)\,dy$。则 $G$ 绝对连续，因此差 $G(x)-F(x)$ 也绝对连续。由 Lebesgue 微分定理（定理 1.4），几乎处处有 $G'(x)=F'(x)$；于是 $F-G$ 几乎处处导数为零。由前一定理可知 $F-G$ 是常数。令 $x=a$，即得到所需结论。

反向结论来自前面的观察：$\int_a^xf(y)\,dy$ 绝对连续；再由 Lebesgue 微分定理，几乎处处有 $F'(x)=f(x)$。$\square$

### 3.3 跳跃函数的可微性

现在考察不要求连续的单调函数。由此得到的分析将使我们能够去掉定理 3.4 证明中所作的连续性假设。

与前面一样，可假设 $F$ 递增且有界。特别地，这两个条件保证极限$$F(x^-)=\lim_{\substack{y\to x\\y<x}}F(y), \qquad F(x^+)=\lim_{\substack{y\to x\\y>x}}F(y)$$存在。当然，$F(x^-)\le F(x)\le F(x^+)$。若 $F(x^-)=F(x^+)$，则 $F$ 在 $x$ 处连续；否则称 $F$ 在 $x$ 处有**跳跃间断**。所幸，这些间断易于处理，因为它们至多可数。

**引理 3.12**：$[a,b]$ 上的有界递增函数 $F$ 至多有可数个间断点。

*证明*：若 $F$ 在 $x$ 处不连续，可选有理数 $r_x$，使 $F(x^-)<r_x<F(x^+)$。若 $F$ 在 $x$ 和 $z$ 处不连续且 $x<z$，则 $F(x^+)\le F(z^-)$，故 $r_x<r_z$。因此每个有理数至多对应一个 $F$ 的间断点，$F$ 至多有可数个间断点。$\square$

令 $\{x_n\}_{n=1}^{\infty}$ 表示 $F$ 的不连续点，并令 $\alpha_n$ 表示 $F$ 在 $x_n$ 处的跳跃，即 $\alpha_n=F(x_n^+)-F(x_n^-)$。于是$$F(x_n^+)=F(x_n^-)+\alpha_n$$并且$$F(x_n)=F(x_n^-)+\theta_n\alpha_n,\qquad\text{其中 }0\le\theta_n\le1.$$令$$j_n(x)= \begin{cases} 0,&x<x_n,\\ \theta_n,&x=x_n,\\ 1,&x>x_n. \end{cases}$$定义与 $F$ 对应的**跳跃函数**$$J_F(x)=\sum_{n=1}^{\infty}\alpha_nj_n(x).$$若不致混淆，简记为 $J$。

首先注意，若 $F$ 有界，则$$\sum_{n=1}^{\infty}\alpha_n\le F(b)-F(a)<\infty,$$因此定义 $J$ 的级数绝对且一致收敛。

**引理 3.13**：设 $F$ 在 $[a,b]$ 上递增且有界，则：

- (i) $J(x)$ 恰在点集 $\{x_n\}$ 上不连续，且在 $x_n$ 处的跳跃与 $F$ 相同；
- (ii) 差函数 $F(x)-J(x)$ 递增且连续。

*证明*：若 $x\ne x_n$ 对所有 $n$ 成立，则每个 $j_n$ 在 $x$ 处连续；由级数一致收敛，$J$ 在 $x$ 处连续。若 $x=x_N$，则$$J(x)=\sum_{n=1}^{N}\alpha_nj_n(x) +\sum_{n=N+1}^{\infty}\alpha_nj_n(x).$$由同样的论证，右侧第二个级数在 $x$ 处连续；显然第一个有限和在 $x_N$ 处有大小为 $\alpha_N$ 的跳跃。因此 (i) 成立。

对 (ii)，由 (i) 立即可知 $F-J$ 连续。最后，若 $y>x$，则$$J(y)-J(x)=\sum_{x<x_n<y}\alpha_n+\sum_{x=x_n}(1-\theta_n)\alpha_n+\sum_{y=x_n}\theta_n\alpha_n\le F(y)-F(x),$$最后一个不等式由 $F$ 递增得出。（原书在中间使用 $\sum_{x<x_n\le y}\alpha_n$ 作为上界；当端点恰为跳跃点时，应计入端点的相应比例，故这里写出完整的端点项。）因此$$F(x)-J(x)\le F(y)-J(y),$$即 $F-J$ 递增。$\square$

由于 $F(x)=[F(x)-J(x)]+J(x)$，最后只需证明 $J$ 几乎处处可微。

**定理 3.14**：上述跳跃函数 $J$ 的导数 $J'(x)$ 几乎处处存在且为零。

*证明*：给定 $\epsilon>0$，令 $E$ 为满足$$\limsup_{h\to0}\frac{J(x+h)-J(x)}h>\epsilon\quad (10)$$的点 $x$ 所成的集合。$E$ 可测。（这一事实的证明概要见下文练习 14。）令 $\delta=m(E)$，只需证明 $\delta=0$。

注意，由于定义 $J$ 的级数 $\sum\alpha_n$ 收敛，对稍后选定的任意 $\eta>0$，可取充分大的 $N$，使 $\sum_{n>N}\alpha_n<\eta$。令$$J_0(x)=\sum_{n>N}\alpha_nj_n(x),$$则按 $N$ 的选取，$$J_0(b)-J_0(a)<\eta.\quad (11)$$然而 $J-J_0$ 是有限个 $\alpha_nj_n(x)$ 之和。因此将式 (10) 中的 $J$ 换成 $J_0$ 后，满足该条件的点集与 $E$ 至多相差有限个点，即 $\{x_1,\ldots,x_N\}$。于是可找到紧集 $K$，满足 $m(K)\ge\delta/2$，且对每个 $x\in K$ 都有 $\limsup_{h\to0}\frac{J_0(x+h)-J_0(x)}h>\epsilon$。因此存在包含 $x$ 的区间 $I_x=(a_x,b_x)$，使 $J_0(b_x)-J_0(a_x)>\epsilon(b_x-a_x)$。先选出有限个这样的区间覆盖 $K$，再应用引理 1.2，选出两两不交的区间 $I_1,\ldots,I_n$，使 $\sum_{j=1}^{n}m(I_j)\ge\frac{m(K)}3$。当然，每个 $I_j=(a_j,b_j)$ 都满足$$J_0(b_j)-J_0(a_j)>\epsilon(b_j-a_j).$$于是

$$

\begin{aligned}
J_0(b)-J_0(a)
&\ge\sum_{j=1}^{n}\bigl(J_0(b_j)-J_0(a_j)\bigr)\\
&>\epsilon\sum_{j=1}^{n}(b_j-a_j)
\ge\frac{\epsilon}{3}m(K)
\ge\frac{\epsilon\delta}{6}.
\end{aligned}
$$

原书末式的求和上限印作 $N$，这里按刚选出的区间 $I_1,\ldots,I_n$ 写作 $n$。由式 (11)，$\epsilon\delta/6<\eta$。而 $\eta$ 可以任意选取，故 $\delta=0$，定理得证。$\square$
