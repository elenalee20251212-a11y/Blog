---
title: Real Analysis 第三章 习题与问题
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 17
---

# 3 微分与积分

## 5 练习

**练习 1**：设 $\varphi$ 是 $\mathbb R^d$ 上的可积函数，且 $\int_{\mathbb R^d}\varphi(x)\,dx=1$。令 $K_\delta(x)=\delta^{-d}\varphi(x/\delta)$，其中 $\delta>0$。

- (a) 证明 $\{K_\delta\}_{\delta>0}$ 是一族良核。
- (b) 进一步假设 $\varphi$ 有界且支集有界。验证 $\{K_\delta\}_{\delta>0}$ 是恒等逼近。
- (c) 证明对良核也成立定理 2.3（$L^1$ 范数收敛）。

**练习 2**：设 $\{K_\delta\}$ 是一族核，并满足：

- (i) 对所有 $\delta>0$，$|K_\delta(x)|\le A\delta^{-d}$。
- (ii) 对所有 $\delta>0$，$|K_\delta(x)|\le A\delta/|x|^{d+1}$。
- (iii) 对所有 $\delta>0$，$\int_{-\infty}^{\infty}K_\delta(x)\,dx=0$。

因此，$K_\delta$ 满足本题的条件 (i)、(ii)，即本节恒等逼近定义中的 (ii′)、(iii′)，但其平均值为 $0$ 而非 $1$。原书在这里将恒等逼近的条件编号写为 (i)、(ii)，并在 (iii) 中使用一维积分记号；在一般 $d$ 维情形，(iii) 应理解为 $\int_{\mathbb R^d}K_\delta(x)\,dx=0$。证明：若 $f$ 在 $\mathbb R^d$ 上可积，则$$(f*K_\delta)(x)\to0\qquad\text{对几乎处处的 }x,\quad\text{当 }\delta\to0.$$

**练习 3**：设 $0$ 是集合 $E\subset\mathbb R$ 的一个（Lebesgue）密度点。证明：对下面列出的每一条单独条件，都存在无穷多个点 $x_n\in E$，使得 $x_n\ne0$ 且当 $n\to\infty$ 时 $x_n\to0$。

- (a) 对每个 $n$，$-x_n\in E$。
- (b) 除此之外，对每个 $n$，$2x_n\in E$。

   推广此结论。

**练习 4**：设 $f$ 在 $\mathbb R^d$ 上可积且不恒为零。证明$$f^*(x)\ge\frac{c}{|x|^d}\qquad\text{对某个 }c>0\text{ 及所有 }|x|\ge1.$$由此推出 $f^*$ 在 $\mathbb R^d$ 上不可积。然后证明：当 $\int|f|=1$ 时，弱型估计$$m(\{x:f^*(x)>\alpha\})\le\frac c\alpha\qquad(\alpha>0)$$在下述意义下是最佳的：若 $f$ 的支集包含在单位球中且 $\int|f|=1$，则存在 $c'>0$，使得对所有充分小的 $\alpha$，$$m(\{x:f^*(x)>\alpha\})\ge\frac{c'}\alpha.$$提示：第一部分使用如下事实：对某个球 $B$，有 $\int_B|f|>0$。

**练习 5**：考虑 $\mathbb R$ 上定义的函数$$f(x)=\begin{cases}\dfrac{1}{|x|(\log(1/|x|))^2},&|x|\le\tfrac12,\\0,&\text{其他情形。}\end{cases}$$

- (a) 验证 $f$ 可积。
- (b) 证明$$f^*(x)\ge\frac{c}{|x|\log(1/|x|)} \qquad\text{对某个 }c>0\text{ 及所有 }|x|\le\tfrac12,$$并由此推出极大函数 $f^*$ 不局部可积。

**练习 6**：在一维情形，极大函数基本不等式 (1) 有一个等式形式。定义“单侧”极大函数$$f^*_+(x)=\sup_{h>0}\frac1h\int_x^{x+h}|f(y)|\,dy.$$若 $E^+_\alpha=\{x\in\mathbb R:f^*_+(x)>\alpha\}$，则$$m(E^+_\alpha)=\frac1\alpha\int_{E^+_\alpha}|f(y)|\,dy.$$提示：对 $F(x)=\int_0^x|f(y)|\,dy-\alpha x$ 应用引理 3.5。此时 $E^+_\alpha$ 是互不相交区间 $(a_k,b_k)$ 的并，并且 $\int_{a_k}^{b_k}|f(y)|\,dy=\alpha(b_k-a_k)$。原书此处印作 $\alpha(a_k-b_k)$，与左侧非负积分及结论符号矛盾。

**练习 7**：利用推论 1.5 证明：若 $E\subset[0,1]$ 可测，且对 $[0,1]$ 中每个区间 $I$ 都有 $m(E\cap I)\ge\alpha m(I)$（其中 $\alpha>0$），则 $m(E)=1$。另见第一章练习 28。

**练习 8**：设 $A\subset\mathbb R$ 是 Lebesgue 可测集，且 $m(A)>0$。是否存在数列 $\{s_n\}_{n=1}^\infty$，使得 $\bigcup_{n=1}^\infty(A+s_n)$ 在 $\mathbb R$ 中的补集为零测集？

   提示：对每个 $\epsilon>0$，找一个长度为 $\ell_\epsilon$ 的区间 $I_\epsilon$，使 $m(A\cap I_\epsilon)\ge(1-\epsilon)m(I_\epsilon)$。考虑 $\bigcup_{k=-\infty}^{\infty}(A+t_k)$，其中 $t_k=k\ell_\epsilon$，再改变 $\epsilon$。

**练习 9**：设 $F$ 是 $\mathbb R$ 的闭子集，$\delta(x)$ 表示 $x$ 到 $F$ 的距离，即$$\delta(x)=d(x,F)=\inf\{|x-y|:y\in F\}.$$显然，当 $x\in F$ 时，$\delta(x+y)\le|y|$。证明更精细的估计：$$\delta(x+y)=o(|y|)\qquad\text{对几乎处处的 }x\in F,$$即当 $y\to0$ 时，$\delta(x+y)/|y|\to0$ 对几乎处处的 $x\in F$ 成立。提示：假设 $x$ 是 $F$ 的密度点。

**练习 10**：构造一个定义在 $\mathbb R$ 上的增函数，使它的不连续点集恰为 $\mathbb Q$。

**练习 11**：设 $a,b>0$，令$$f(x)=\begin{cases}x^a\sin(x^{-b}),&0<x\le1,\\0,&x=0.\end{cases}$$证明：$f$ 在 $[0,1]$ 上有界变差，当且仅当 $a>b$。然后取 $a=b$，对每个 $0<\alpha<1$ 构造一个满足指数为 $\alpha$ 的 Lipschitz 条件$$|f(x)-f(y)|\le A|x-y|^\alpha,$$但不具有有界变差的函数。提示：当 $h>0$ 时，差 $|f(x+h)-f(x)|$ 可分别用 $C(x+h)^a$ 或由中值定理得到的 $C'h/x$ 估计。再分 $x^{a+1}\ge h$ 与 $x^{a+1}<h$ 两种情况讨论。$\alpha$ 与 $a$ 有何关系？

**练习 12**：设 $F(x)=x^2\sin(1/x^2)$（$x\ne0$），且 $F(0)=0$。证明 $F'(x)$ 对每个 $x$ 都存在，但 $F'$ 在 $[-1,1]$ 上不可积。

**练习 13**：直接从定义证明 Cantor–Lebesgue 函数不是绝对连续函数。

**练习 14**：下面涉及函数可微性讨论中出现的可测性问题。

- (a) 设 $F$ 在 $[a,b]$ 上连续。证明$$D^+(F)(x)=\limsup_{\substack{h\to0\\h>0}}\frac{F(x+h)-F(x)}{h}$$是可测函数。
- (b) 设 $J(x)=\sum_{n=1}^{\infty}\alpha_nj_n(x)$ 是第三章 3.3 节中的跳跃函数。证明$$\limsup_{h\to0}\frac{J(x+h)-J(x)}h$$是可测函数。

   提示：(a) 中，由 $F$ 的连续性，取上极限时可把 $h$ 限制为可数多个值。(b) 中，给定 $k>m$，令 $F^N_{k,m}=\sup_{1/k\le|h|\le1/m}\left|\frac{J_N(x+h)-J_N(x)}h\right|$，其中 $J_N(x)=\sum_{n=1}^N\alpha_nj_n(x)$。注意每个 $F^N_{k,m}$ 都可测。然后依次令 $N\to\infty$、$k\to\infty$，最后令 $m\to\infty$。

**练习 15**：设 $F$ 连续且有界变差。证明 $F=F_1-F_2$，其中 $F_1$ 与 $F_2$ 都单调且连续。

**练习 16**：证明若 $F$ 在 $[a,b]$ 上有界变差，则：

- (a) $\int_a^b|F'(x)|\,dx\le T_F(a,b)$。
- (b) $\int_a^b|F'(x)|\,dx=T_F(a,b)$ 当且仅当 $F$ 绝对连续。

   由 (b) 推出：由 $z$ 参数化的可求长曲线，其长度公式 $L=\int_a^b|z'(t)|\,dt$ 成立，当且仅当 $z$ 绝对连续。

**练习 17**：证明：若 $\{K_\epsilon\}_{\epsilon>0}$ 是一族恒等逼近，则存在常数 $c>0$，使对所有可积函数 $f$ 及所有 $x$，$$\sup_{\epsilon>0}|(f*K_\epsilon)(x)|\le cf^*(x).$$

**练习 18**：验证第一章练习 2 中给出的 Cantor–Lebesgue 函数定义与第三章 3.1 节中的定义一致。

**练习 19**：设 $f:\mathbb R\to\mathbb R$ 绝对连续。证明：

- (a) $f$ 将零测集映为零测集。
- (b) $f$ 将可测集映为可测集。

**练习 20**：本题讨论 $F$ 在 $[a,b]$ 上绝对连续且递增的情形。令 $A=F(a)$、$B=F(b)$。

- (a) 存在这样的 $F$，它还严格递增，但在一个正测度集合上满足 $F'(x)=0$。
- (b) (a) 中的 $F$ 可选得使得存在可测集 $E\subset[A,B]$，满足 $m(E)=0$，但 $F^{-1}(E)$ 不可测。
- (c) 然而，对任一递增绝对连续函数 $F$ 及 $[A,B]$ 中任一可测集 $E$，集合 $F^{-1}(E)\cap\{F'(x)>0\}$ 可测。

   提示：(a) 令 $F(x)=\int_a^x\chi_K(t)\,dt$，其中 $K$ 是某个正测度 Cantor 型集合 $C$ 的补集。原书积分中的被积函数写作 $\chi_K(x)$，这里按积分变量将其记为 $\chi_K(t)$。(b) 注意 $F(C)$ 是零测集。(c) 先证明对任一开集 $\mathcal O$，有 $m(\mathcal O)=\int_{F^{-1}(\mathcal O)}F'(x)\,dx$。

**练习 21**：设 $F$ 在 $[a,b]$ 上绝对连续且递增，$F(a)=A$、$F(b)=B$。令 $f$ 是 $[A,B]$ 上任一可测函数。

- (a) 证明 $f(F(x))F'(x)$ 在 $[a,b]$ 上可测。注意：由练习 20(b)，$f(F(x))$ 未必可测。
- (b) 证明变量替换公式：若 $f$ 在 $[A,B]$ 上可积，则 $f(F(x))F'(x)$ 也可积，并且$$\int_A^Bf(y)\,dy=\int_a^bf(F(x))F'(x)\,dx.$$提示：从练习 20(c) 中使用的恒等式 $m(\mathcal O)=\int_{F^{-1}(\mathcal O)}F'(x)\,dx$ 出发。

**练习 22**：设 $F$ 与 $G$ 在 $[a,b]$ 上绝对连续。证明它们的乘积 $FG$ 也绝对连续。由此推出：

- (a) 若 $F$ 与 $G$ 在 $[a,b]$ 上绝对连续，则$$\int_a^bF'(x)G(x)\,dx=-\int_a^bF(x)G'(x)\,dx+[F(x)G(x)]_a^b.$$
- (b) 设 $F$ 在 $[-\pi,\pi]$ 上绝对连续，且 $F(\pi)=F(-\pi)$。令$$a_n=\frac1{2\pi}\int_{-\pi}^{\pi}F(x)e^{-inx}\,dx,$$使 $F(x)\sim\sum a_ne^{inx}$。证明$$F'(x)\sim\sum in a_ne^{inx}.$$
- (c) 若 $F(-\pi)\ne F(\pi)$，会发生什么？提示：考虑 $F(x)=x$。

**练习 23**：设 $F$ 在 $[a,b]$ 上连续。证明：

- (a) 若对每个 $x\in[a,b]$，$(D^+F)(x)\ge0$，则 $F$ 在 $[a,b]$ 上递增。
- (b) 若 $F'(x)$ 对每个 $x\in(a,b)$ 都存在，且 $|F'(x)|\le M$，则 $|F(x)-F(y)|\le M|x-y|$，且 $F$ 绝对连续。

   提示：(a) 只需证明 $F(b)-F(a)\ge0$。反设不然。令 $G_\epsilon(x)=F(x)-F(a)+\epsilon(x-a)$；当 $\epsilon>0$ 充分小时，$G_\epsilon(a)=0$ 而 $G_\epsilon(b)<0$。取满足 $G_\epsilon(x_0)\ge0$ 的最大 $x_0\in[a,b)$。然而 $(D^+G_\epsilon)(x_0)>0$。

**练习 24**：设 $F$ 在 $[a,b]$ 上递增。

- (a) 证明可以写成$$F=F_A+F_C+F_J,$$其中 $F_A,F_C,F_J$ 都递增，并且：
  - (i) $F_A$ 绝对连续。
  - (ii) $F_C$ 连续，但几乎处处有 $F_C'(x)=0$。
  - (iii) $F_J$ 是跳跃函数。
- (b) 此外，每个分量 $F_A,F_C,F_J$ 都唯一确定到一个加法常数。

   上述称为 $F$ 的 Lebesgue 分解。任意有界变差函数也有相应的分解。

**练习 25**：本题说明微分定理 1.4、3.4 与 3.11 中需要允许一般零测异常集。设 $E$ 是 $\mathbb R^d$ 中任意零测集。证明：

- (a) 存在 $\mathbb R^d$ 上非负可积函数 $f$，使得$$\liminf_{\substack{m(B)\to0\\x\in B}}\frac1{m(B)}\int_Bf(y)\,dy=\infty \qquad\text{对每个 }x\in E.$$
- (b) 当 $d=1$ 时，此结论可表述为：存在递增绝对连续函数 $F$，使得$$D_+(F)(x)=D_-(F)(x)=\infty\qquad\text{对每个 }x\in E.$$

   提示：找开集 $\mathcal O_n\supset E$，使 $m(\mathcal O_n)<2^{-n}$，并令 $f(x)=\sum_{n=1}^{\infty}\chi_{\mathcal O_n}(x)$。

**练习 26**：第一章第二节给出的任意集合 $E$ 的外测度 $m_*(E)$，可用另一种方式定义：将以正方体覆盖 $E$ 改为以球覆盖。具体地，令 $m_*^{\mathcal B}(E)$ 为 $\sum_{j=1}^{\infty}m(B_j)$ 的下确界，其中下确界取遍所有覆盖 $E\subset\bigcup_{j=1}^{\infty}B_j$ 的开球族。证明 $m_*(E)=m_*^{\mathcal B}(E)$。（注意这一结果给出 Lebesgue 测度旋转不变性的另一种证明。）

   显然 $m_*(E)\le m_*^{\mathcal B}(E)$。证明反向不等式，可证明：对任意 $\epsilon>0$，存在球族 $\{B_j\}$，使 $E\subset\bigcup_jB_j$ 且 $\sum_jm(B_j)\le m_*(E)+\epsilon$。还要注意，对任意预先给定的 $\delta$，可令这些球的直径都小于 $\delta$。

   提示：先设 $E$ 可测，选开集 $\mathcal O\supset E$ 使 $m(\mathcal O-E)<\epsilon'$。再利用推论 3.10，找球 $B_1,\ldots,B_N$，使 $\sum_{j=1}^Nm(B_j)\le m(E)+2\epsilon'$，且 $m(E-\bigcup_{j=1}^NB_j)\le3\epsilon'$。最后用一族正方体覆盖 $E-\bigcup_{j=1}^NB_j$，使其测度之和不超过 $4\epsilon'$，再用包含这些正方体的球替换它们。对一般的 $E$，先将上述论证应用于 $E$ 本身为一个正方体的情形。

**练习 27**：可求长曲线几乎处处有切线。请将此陈述说得精确。

**练习 28**：$\mathbb R^d$ 中的曲线是区间 $[a,b]$ 到 $\mathbb R^d$ 的连续映射 $t\mapsto z(t)$。

- (a) 陈述并证明第三章定理 3.1、4.1 与 4.3 中关于曲线可求长性及其长度的结论在 $\mathbb R^d$ 中的相应版本。
- (b) 对 $\mathbb R^d$ 中的紧集 $K$，定义其（一维）Minkowski 容度 $\mathcal M(K)$ 为$$\frac{m(K^\delta)}{m_{d-1}(B(\delta))}\qquad\text{当 }\delta\to0$$时的极限（如果该极限存在），其中 $m_{d-1}(B(\delta))$ 是 $\mathbb R^{d-1}$ 中球 $B(\delta)=\{x\in\mathbb R^{d-1}:|x|<\delta\}$ 的测度。陈述并证明命题 4.5 与 4.7 对 $\mathbb R^d$ 中曲线的相应版本。

**练习 29**：设 $\Gamma=\{z(t):a\le t\le b\}$ 是一条曲线，并且满足指数为 $\alpha$ 的 Lipschitz 条件，其中 $1/2\le\alpha\le1$，即$$|z(t)-z(t')|\le A|t-t'|^\alpha\qquad\text{对所有 }t,t'\in[a,b].$$证明当 $0<\delta\le1$ 时，$m(\Gamma^\delta)=O(\delta^{2-1/\alpha})$。

**练习 30**：若有界函数 $F$ 在 $\mathbb R$ 的每个有限子区间 $[a,b]$ 上都有界变差，且 $\sup_{a,b}T_F(a,b)<\infty$，则称 $F$ 在 $\mathbb R$ 上有界变差。证明这样的 $F$ 有以下两个性质：

- (a) 对某个常数 $A$ 及所有 $h\in\mathbb R$，$\int_{\mathbb R}|F(x+h)-F(x)|\,dx\le A|h|$。
- (b) 对所有支集有界且满足 $\sup_{x\in\mathbb R}|\varphi(x)|\le1$ 的 $C^1$ 函数 $\varphi$，$\left|\int_{\mathbb R}F(x)\varphi'(x)\,dx\right|\le A$。

   问题 6* 将给出反向结论及其在 $\mathbb R^d$ 中的对应版本。提示：(a) 中写成 $F=F_1-F_2$，其中 $F_j$ 单调且有界；(b) 由 (a) 推出。

**练习 31**：设 $F$ 是第三章 3.1 节中描述的 Cantor–Lebesgue 函数。考虑其图像曲线，即 $x(t)=t$、$y(t)=F(t)$（$0\le t\le1$）。证明该曲线在 $0\le t\le\bar x$ 上的部分长度为 $L(\bar x)=\bar x+F(\bar x)$。因此，整条曲线的长度为 $2$。

**练习 32**：设 $f:\mathbb R\to\mathbb R$。证明：存在常数 $M$，使对所有 $x,y\in\mathbb R$，$f$ 满足 Lipschitz 条件$$|f(x)-f(y)|\le M|x-y|,$$当且仅当 $f$ 满足下列两个性质：

- (i) $f$ 绝对连续。
- (ii) 几乎处处有 $|f'(x)|\le M$。

## 6 问题

**问题 1**：证明 Vitali 覆盖引理的下述变体：若集合族 $\mathcal B$ 在 Vitali 意义下覆盖 $E$，且 $0<m_*(E)<\infty$，则对每个 $\eta>0$，存在 $\mathcal B$ 中可数个两两不交的球 $\{B_j\}_{j=1}^{\infty}$，使得$$m_*\left(E\setminus\bigcup_{j=1}^{\infty}B_j\right)=0,\qquad \sum_{j=1}^{\infty}|B_j|\le(1+\eta)m_*(E).$$

**问题 2**：下述简单的一维覆盖引理可用于许多情形。设 $I_1,I_2,\ldots,I_N$ 是给定的有限个 $\mathbb R$ 中开区间。证明存在两个有限子族 $I'_1,I'_2,\ldots,I'_K$ 与 $I''_1,I''_2,\ldots,I''_L$，使每个子族中的区间两两不交，并且$$\bigcup_{j=1}^NI_j=\left(\bigcup_{k=1}^KI'_k\right)\cup\left(\bigcup_{\ell=1}^LI''_\ell\right).$$注意，与引理 1.2 不同，这里覆盖的是整个并集，而不只是其中一部分。

   提示：取左端点尽可能靠左的区间作为 $I'_1$，删去所有包含在 $I'_1$ 中的区间。若其余区间都与 $I'_1$ 不交，则再次选取左端点尽可能靠左的区间，记为 $I'_2$。否则，选取一个与 $I'_1$ 相交且向右延伸尽可能远的区间，记为 $I''_1$。重复此过程。

**问题 3\***：高维中不存在问题 2 的直接对应版本。不过 Besicovitch 覆盖引理可以给出完整覆盖。该引理的一个版本断言：存在只依赖维数 $d$ 的整数 $N$，具有下述性质。设 $E\subset\mathbb R^d$ 是任意有界集，球族 $\mathcal B$ 以（强）意义覆盖 $E$，也就是说，对每个 $x\in E$，$\mathcal B$ 中存在一个以 $x$ 为中心的球。则存在原球族 $\mathcal B$ 的 $N$ 个子族 $\mathcal B_1,\mathcal B_2,\ldots,\mathcal B_N$，每个 $\mathcal B_j$ 中的球两两不交，并且令 $\mathcal B'=\mathcal B_1\cup\cdots\cup\mathcal B_N$，则$$E\subset\bigcup_{B\in\mathcal B'}B.$$

**问题 4**：定义在区间 $(a,b)$ 上的实值函数 $\varphi$ 称为凸函数，若其图像上方的区域 $\{(x,y)\in\mathbb R^2:y>\varphi(x),\ a\le x\le b\}$ 是第一章 5* 节中所定义的凸集。等价地，$\varphi$ 为凸函数，当且仅当对所有 $x_1,x_2\in(a,b)$ 及 $0\le\theta\le1$，$$\varphi(\theta x_1+(1-\theta)x_2)\le\theta\varphi(x_1)+(1-\theta)\varphi(x_2).$$由此还可得到斜率的不等式：当 $x<y$、$h>0$ 且 $x+h<y$ 时，$$\frac{\varphi(x+h)-\varphi(x)}h\le\frac{\varphi(y)-\varphi(x)}{y-x}\le\frac{\varphi(y)-\varphi(y-h)}h.$$据此可证明以下结论。

- (a) $\varphi$ 在 $(a,b)$ 上连续。
- (b) $\varphi$ 在 $(a,b)$ 的每个真闭子区间 $[a',b']$ 上都满足指数为 $1$ 的 Lipschitz 条件。因此 $\varphi$ 在每个此类子区间上绝对连续。
- (c) 除至多可数多个点外，$\varphi'$ 都存在；$\varphi'=D^+\varphi$ 是增函数，并且$$\varphi(y)-\varphi(x)=\int_x^y\varphi'(t)\,dt.$$
- (d) 反过来，若 $\psi$ 是 $(a,b)$ 上任一增函数，则 $\varphi(x)=\int_c^x\psi(t)\,dt$ 是 $(a,b)$ 上的凸函数，其中 $c\in(a,b)$。

**问题 5**：设 $F$ 在 $[a,b]$ 上连续，在每个 $x\in(a,b)$ 处 $F'(x)$ 存在，且 $F'$ 可积。证明 $F$ 绝对连续，并且$$F(b)-F(a)=\int_a^bF'(x)\,dx.$$

![凸函数及割线](images/第三章-图13.png)

   图 13：凸函数。

   提示：先假设 $F'(x)\ge0$ 几乎处处，并证明 $F(b)\ge F(a)$。令 $E$ 为满足 $F'(x)<0$ 的那些 $x$ 所成的零测集。根据练习 25，存在递增绝对连续函数 $\Phi$，使得对 $x\in E$，$D^+\Phi(x)=\infty$。对每个 $\delta$ 考虑 $F+\delta\Phi$，并应用练习 23(a) 的结论。

**问题 6\***：下述练习 30 的逆命题刻画了有界变差函数。设 $F$ 是 $\mathbb R$ 上有界可测函数。若 $F$ 满足该练习的条件 (a) 或 (b)，则可在一个零测集上修改 $F$，使它成为 $\mathbb R$ 上的有界变差函数。此外，在 $\mathbb R^d$ 上有如下断言：设 $F$ 是 $\mathbb R^d$ 上有界可测函数。则关于 $F$ 的下列两个条件等价：

- (a′) 对所有 $h\in\mathbb R^d$，$\int_{\mathbb R^d}|F(x+h)-F(x)|\,dx\le A|h|$。
- (b′) 对每个 $j=1,\ldots,d$，$\left|\int_{\mathbb R^d}F(x)\frac{\partial\varphi}{\partial x_j}\,dx\right|\le A$；这里 $\varphi$ 遍历所有支集有界且满足 $\sup_{x\in\mathbb R^d}|\varphi(x)|\le1$ 的 $C^1$ 函数。

   满足 (a′) 或 (b′) 的函数类，是 $\mathbb R^d$ 上有界变差函数类的推广。

**问题 7**：考虑函数$$f_1(x)=\sum_{n=0}^{\infty}2^{-n}e^{2\pi i2^nx}.$$

- (a) 证明对每个 $0<\alpha<1$，$f_1$ 都满足 $|f_1(x)-f_1(y)|\le A_\alpha|x-y|^\alpha$。
- (b) * 然而，$f_1$ 处处不可微，因而不具有有界变差。

**问题 8\***：令 $\mathcal R$ 表示 $\mathbb R^2$ 中所有包含原点且边平行于坐标轴的矩形。考虑与此族对应的极大算子$$f^*_{\mathcal R}(x)=\sup_{R\in\mathcal R}\frac1{m(R)}\int_R|f(x-y)|\,dy.$$

- (a) 映射 $f\mapsto f^*_{\mathcal R}$ 不满足弱型不等式$$m(\{x:f^*_{\mathcal R}(x)>\alpha\})\le\frac A\alpha\|f\|_{L^1},$$其中该不等式要求对所有 $\alpha>0$、所有可积 $f$ 及某个常数 $A>0$ 均成立。
- (b) 利用 (a) 可证明，存在 $f\in L^1(\mathbb R)$【原书如此；由此处 $\mathbb R^2$ 的区域和矩形积分可知，空间应为 $L^1(\mathbb R^2)$】，使得对几乎处处的 $x$，$$\limsup_{\substack{\operatorname{diam}(R)\to0\\R\in\mathcal R}}\frac1{m(R)}\int_Rf(x-y)\,dy=\infty.$$其中 $\operatorname{diam}(R)=\sup_{x,y\in R}|x-y|$ 是矩形的直径。

   提示：(a) 令 $B$ 为单位球，考虑函数 $\varphi(x)=\chi_B(x)/m(B)$。当 $\delta>0$ 时，令 $\varphi_\delta(x)=\delta^{-2}\varphi(x/\delta)$。若弱型不等式成立，则由$$(\varphi_\delta)^*_{\mathcal R}(x)\longrightarrow\frac1{|x_1||x_2|}\qquad(\delta\to0, x_1x_2\ne0)$$可得$$m(\{|x|\le1:|x_1x_2|^{-1}>\alpha\})\le\frac A\alpha.$$但当 $\alpha\to\infty$ 时，左侧的量级为 $(\log\alpha)/\alpha$，矛盾。
