---
title: Real Analysis 第三章 3 函数的可微性：有界变差
date: 2026-10-20T15:22:40.000Z
tags: null
category: mathematics/analysis-topology/stein-measure-theory
order: 14
---

# 3 微分与积分

## 3 函数的可微性

现在讨论本章开头提出的第二个问题：寻找函数 $F$ 的一个宽泛条件，使得恒等式$$F(b)-F(a)=\int_a^bF'(x)\,dx\quad (6)$$成立。对这一恒等式作一般表述有两个困难。首先，由于存在不可微函数，若仅假设 $F$ 连续，等式 (6) 右端可能没有意义。<sup>4</sup> 其次，即使 $F'(x)$ 对每个 $x$ 都存在，函数 $F'$ 也未必（Lebesgue）可积（见练习 12）。

如何处理前述困难？一种办法是把范围限制在由可积函数的不定积分得到的函数 $F$ 上。这就引出如何刻画此类函数的问题。为研究它，我们先考虑一个更大的函数类：有界变差函数。该类函数与曲线可求长性密切相关，故从这一联系入手。

### 3.1 有界变差函数

设 $\gamma$ 是平面中的参数曲线 $z(t)=(x(t),y(t))$，其中 $a\le t\le b$，且 $x(t),y(t)$ 是 $[a,b]$ 上的连续实值函数。若存在 $M<\infty$，使得对 $[a,b]$ 的任意分割 $a=t_0<t_1<\cdots<t_N=b$，都有$$\sum_{j=1}^{N}|z(t_j)-z(t_{j-1})|\le M,\quad (7)$$则称曲线 $\gamma$ 是**可求长的**。按定义，曲线 $\gamma$ 的长度 $L(\gamma)$ 是左侧求和在所有分割上的上确界，即$$L(\gamma)=\sup_{a=t_0<t_1<\cdots<t_N=b} \sum_{j=1}^{N}|z(t_j)-z(t_{j-1})|.$$等价地，$L(\gamma)$ 是所有满足式 (7) 的 $M$ 的下确界。从几何上说，$L(\gamma)$ 是将曲线用折线逼近，并让区间 $[a,b]$ 的分割越来越细时，折线长度的极限（见图 3）。

![可求长曲线的折线逼近](images/第三章-图3.png)

图 3：用折线逼近可求长曲线。

自然会问：$x(t),y(t)$ 满足什么解析条件才能保证 $\gamma$ 可求长？特别地，$x(t),y(t)$ 的导数是否必须存在？若存在，是否有期望的公式$$L(\gamma)=\int_a^b\bigl(x'(t)^2+y'(t)^2\bigr)^{1/2}\,dt?$$第一个问题的答案直接引出有界变差函数类；该函数类在微分理论中起关键作用。

设 $F(t)$ 是定义在 $[a,b]$ 上的复值函数，并取该区间的分割 $a=t_0<t_1<\cdots<t_N=b$。$F$ 关于此分割的变差定义为$$\sum_{j=1}^{N}|F(t_j)-F(t_{j-1})|.$$若 $F$ 关于所有分割的变差都有界，即存在 $M<\infty$，使得对所有分割 $a=t_0<t_1<\cdots<t_N=b$ 都有$$\sum_{j=1}^{N}|F(t_j)-F(t_{j-1})|\le M,$$则称 $F$ 是**有界变差函数**。此定义不要求 $F$ 连续；但将其用于曲线时，我们会假设 $F(t)=z(t)=x(t)+iy(t)$ 连续。

注意，若 $\widetilde{\mathcal P}$ 是分割 $a=\widetilde t_0<\widetilde t_1<\cdots<\widetilde t_M=b$，而 $\mathcal P$ 是分割 $a=t_0<t_1<\cdots<t_N=b$，并且 $\widetilde{\mathcal P}$ 是 $\mathcal P$ 的加细<sup>5</sup>，则 $F$ 关于 $\widetilde{\mathcal P}$ 的变差不小于关于 $\mathcal P$ 的变差。

**定理 3.1**：由 $(x(t),y(t))$ 参数化的曲线（$a\le t\le b$）可求长，当且仅当 $x(t)$ 与 $y(t)$ 都是有界变差函数。

证明直接来自以下观察：令 $F(t)=x(t)+iy(t)$，则$$F(t_j)-F(t_{j-1}) =(x(t_j)-x(t_{j-1}))+i\bigl(y(t_j)-y(t_{j-1})\bigr),$$而对实数 $a,b$，有 $|a+ib|\le|a|+|b|\le2|a+ib|$。$\square$

直观地说，有界变差函数不能以过大的幅度频繁振荡。下面的例子有助于说明这一点。

先固定一些术语。若实值函数 $F$ 定义在 $[a,b]$ 上，且当 $a\le t_1\le t_2\le b$ 时总有 $F(t_1)\le F(t_2)$，则称 $F$**递增**；若不等式严格，则称 $F$**严格递增**。

**例 1**：实值单调有界函数 $F$ 是有界变差函数。例如，若 $F$ 递增且以 $M$ 为界，则

$$

\begin{aligned}
\sum_{j=1}^{N}|F(t_j)-F(t_{j-1})|
&=\sum_{j=1}^{N}\bigl(F(t_j)-F(t_{j-1})\bigr)\\
&=F(b)-F(a)\le2M.
\end{aligned}
$$

**例 2**：若 $F$ 处处可微且 $F'$ 有界，则 $F$ 是有界变差函数。事实上，若 $|F'|\le M$，由中值定理可知$$|F(x)-F(y)|\le M|x-y|,\qquad x,y\in[a,b].$$从而 $\sum_{j=1}^{N}|F(t_j)-F(t_{j-1})|\le M(b-a)$。（另见练习 23。）

**例 3**：令$$F(x)= \begin{cases} x^a\sin(x^{-b}),&0<x\le1,\\ 0,&x=0. \end{cases}$$ $F$ 在 $[0,1]$ 上是有界变差函数，当且仅当 $a>b$（见练习 11）。图 4 展示了 $a>b$、$a=b$ 和 $a<b$ 三种情形。

![不同 a、b 取值下函数 x^a sin(x^{-b}) 的图像](images/第三章-图4.png)

图 4：不同 $a,b$ 取值下 $x^a\sin(x^{-b})$ 的图像。

下一个结果表明，在某种意义下，上述第一个例子涵盖了所有有界变差函数。证明它之前，需要以下定义。对 $a\le x\le b$，定义 $F$ 在 $[a,x]$ 上的**全变差**$$T_F(a,x)=\sup\sum_{j=1}^{N}|F(t_j)-F(t_{j-1})|,$$上确界取遍 $[a,x]$ 的所有分割。该定义对复值函数 $F$ 也有意义；以下定义则要求 $F$ 为实值函数。类似地，$F$ 在 $[a,x]$ 上的**正变差**定义为$$P_F(a,x)=\sup\sum_{(+)}\bigl(F(t_j)-F(t_{j-1})\bigr),$$其中求和取遍所有满足 $F(t_j)\ge F(t_{j-1})$ 的 $j$，上确界取遍 $[a,x]$ 的所有分割。最后，$F$ 在 $[a,x]$ 上的**负变差**定义为$$N_F(a,x)=\sup\sum_{(-)}-\bigl[F(t_j)-F(t_{j-1})\bigr],$$其中求和取遍所有满足 $F(t_j)\le F(t_{j-1})$ 的 $j$，上确界仍取遍 $[a,x]$ 的所有分割。

**引理 3.2**：设 $F$ 是 $[a,b]$ 上的实值有界变差函数，则对所有 $a\le x\le b$，$$F(x)-F(a)=P_F(a,x)-N_F(a,x),$$并且$$T_F(a,x)=P_F(a,x)+N_F(a,x).$$

*证明*：给定 $\epsilon>0$，存在 $[a,x]$ 的分割 $a=t_0<\cdots<t_N=x$，使得$$\left|P_F-\sum_{(+)}(F(t_j)-F(t_{j-1}))\right|<\epsilon, \qquad \left|N_F-\sum_{(-)}-\bigl(F(t_j)-F(t_{j-1})\bigr)\right|<\epsilon.$$这是因为可先分别利用定义对 $P_F,N_F$ 得到上述估计（所用分割可能不同），再取这两个分割的共同加细。又注意到$$F(x)-F(a)=\sum_{(+)}(F(t_j)-F(t_{j-1})) -\sum_{(-)}-\bigl(F(t_j)-F(t_{j-1})\bigr),$$故 $|F(x)-F(a)-(P_F-N_F)|<2\epsilon$，第一条恒等式得证。

对第二条，注意对 $[a,x]$ 的任意分割 $a=t_0<\cdots<t_N=x$，$$\sum_{j=1}^{N}|F(t_j)-F(t_{j-1})| =\sum_{(+)}(F(t_j)-F(t_{j-1})) +\sum_{(-)}-\bigl(F(t_j)-F(t_{j-1})\bigr).$$因此 $T_F\le P_F+N_F$。另一方面，上式也说明对任意分割，$$\sum_{(+)}(F(t_j)-F(t_{j-1})) +\sum_{(-)}-\bigl(F(t_j)-F(t_{j-1})\bigr)\le T_F.$$再次对 $P_F,N_F$ 定义中的分割取共同加细，可推出 $P_F+N_F\le T_F$，引理得证。$\square$

**定理 3.3**：$[a,b]$ 上实值函数 $F$ 是有界变差函数，当且仅当 $F$ 可写成两个有界递增函数之差。

*证明*：显然，若 $F=F_1-F_2$，且 $F_1,F_2$ 都有界递增，则 $F$ 是有界变差函数。

反过来，设 $F$ 是有界变差函数。令 $F_1(x)=P_F(a,x)+F(a)$，$F_2(x)=N_F(a,x)$。显然 $F_1,F_2$ 都递增且有界变差；由引理，$F(x)=F_1(x)-F_2(x)$。

因此，复值有界变差函数是四个递增函数的复线性组合。$\square$

回到由连续函数 $z(t)=x(t)+iy(t)$ 参数化的曲线 $\gamma$，评论一下它对应的长度函数。假设 $\gamma$ 可求长；对 $a\le A\le B\le b$，令 $L(A,B)$ 为 $\gamma$ 中由满足 $A\le t\le B$ 的参数所对应曲线段的长度。注意 $L(A,B)=T_F(A,B)$，其中 $F(t)=z(t)$。有$$L(A,C)+L(C,B)=L(A,B),\qquad A\le C\le B.\quad (8)$$

还可观察到，$L(A,B)$ 关于 $B$（以及 $A$）连续。由于它是递增函数，要证明它关于 $B$ 左连续，只需证明：给定 $B$ 和 $\epsilon>0$，可找到 $B_1<B$，使 $L(A,B_1)\ge L(A,B)-\epsilon$。为此，先取分割 $A=t_0<t_1<\cdots<t_N=B$，使相应折线长度不小于 $L(A,B)-\epsilon/2$。由 $z(t)$ 连续，可取 $B_1$ 满足 $t_{N-1}<B_1<B$ 且 $|z(B)-z(B_1)|<\epsilon/2$。对加细分割 $t_0<t_1<\cdots<t_{N-1}<B_1<B$，折线长度仍不小于 $L(A,B)-\epsilon/2$。因此分割 $t_0<t_1<\cdots<t_{N-1}<B_1$ 所对应折线长度不小于 $L(A,B)-\epsilon$，故 $L(A,B_1)\ge L(A,B)-\epsilon$。原书在这个截短分割的末尾印作 $t_{N-1}=B_1$，与前面选取的 $t_{N-1}<B_1$ 不符；这里保留原来的各分点并以 $B_1$ 为新端点。

为证明在 $B$ 处右连续，取 $\epsilon>0$ 和任意 $C>B$，并选取 $[B,C]$ 的分割 $B=t_0<t_1<\cdots<t_N=C$，使 $L(B,C)-\frac{\epsilon}{2}<\sum_{j=0}^{N-1}|z(t_{j+1})-z(t_j)|$。如有必要可将此分割加细；由于 $z$ 连续，可以假设 $|z(t_1)-z(t_0)|<\epsilon/2$。令 $B_1=t_1$（原文此处印作 $B_1=z(t_1)$，但按上下文及后续的 $L(B,B_1)$ 应为参数 $t_1$）。于是$$L(B,C)-\frac{\epsilon}{2}<\frac{\epsilon}{2}+L(B_1,C).$$由 $L(B,B_1)+L(B_1,C)=L(B,C)$，可得 $L(B,B_1)<\epsilon$，因此 $L(A,B_1)-L(A,B)<\epsilon$。

上述观察可重述如下：若有界变差函数连续，则它的全变差函数也连续。

下一个结果是微分理论的核心。

**定理 3.4**：若 $F$ 在 $[a,b]$ 上是有界变差函数，则 $F$ 几乎处处可微。

换言之，极限$$\lim_{h\to0}\frac{F(x+h)-F(x)}{h}$$对几乎每个 $x\in[a,b]$ 都存在。由前一结果，只需考虑 $F$ 递增的情形。先进一步假设 $F$ 连续，这会使论证更简单。一般情形留待后面讨论（见第 3.3 节）。届时考察有界变差函数可能的不连续性，并将问题化约到“跳跃函数”情形，也很有启发。

先给出 F. Riesz 的一个漂亮技术引理，它具有覆盖论证的效果。

**引理 3.5**：设 $G$ 是 $\mathbb{R}$ 上的实值连续函数。令 $E$ 为满足下述条件的点 $x$ 所成的集合：$$G(x+h)>G(x)\qquad\text{对某个 }h=h_x>0.$$若 $E$ 非空，则 $E$ 必为开集，因而可写成两两不交开区间的可数并 $E=\bigcup_k(a_k,b_k)$。若该并中 $(a_k,b_k)$ 是有界区间，则$$G(b_k)-G(a_k)=0.$$

*证明*：由于 $G$ 连续，若 $E$ 非空，则 $E$ 显然是开集；由第一章定理 1.3，$E$ 可写成两两不交开区间的可数并。若 $(a_k,b_k)$ 是该分解中的有界区间，则 $a_k\notin E$，故不可能有 $G(b_k)>G(a_k)$。现在假设 $G(b_k)<G(a_k)$。由连续性，可取 $a_k<c<b_k$，使得$$G(c)=\frac{G(a_k)+G(b_k)}2,$$并且可将 $c$ 选为区间 $(a_k,b_k)$ 中最靠右的这类点。由于 $c\in E$，存在 $d>c$ 使得 $G(d)>G(c)$。由于 $b_k\notin E$，对所有 $x\ge b_k$ 都有 $G(x)\le G(b_k)$，故 $d<b_k$。由连续性及 $G(d)>G(c)$，存在 $c'>d$、$c'<b_k$，使得 $G(c')=G(c)$，这与 $c$ 选为最靠右的点矛盾。因此必有 $G(a_k)=G(b_k)$，引理得证。$\square$

**注记**：由于以下原因，这一结果有时称为“日出引理”。设想太阳从东方（右侧）升起，光线平行于 $x$ 轴，则图像 $G$ 上所有形如 $(x,G(x))$ 且 $x\in E$ 的点恰好处于阴影中；图 5 用粗线表示了这些点。

![日出引理的示意图](images/第三章-图5.png)

图 5：日出引理。

对引理 3.5 的证明稍作修改，可得：

**推论 3.6**：设 $G$ 是闭区间 $[a,b]$ 上的实值连续函数。令 $E$ 为所有满足以下条件的 $x\in(a,b)$ 所成的集合：存在 $h>0$ 使 $G(x+h)>G(x)$。则 $E$ 或为空，或为开集。后一情形下，$E$ 是两两不交可数个区间 $(a_k,b_k)$ 的并，且除非 $a=a_k$，都有 $G(a_k)=G(b_k)$；若 $a=a_k$，则只能断定 $G(a_k)\le G(b_k)$。

证明定理 3.4 时，定义$$\triangle_h(F)(x)=\frac{F(x+h)-F(x)}h.$$还考虑 $x$ 处的四个 Dini 数：

$$

\begin{aligned}
D^+(F)(x)&=\limsup_{\substack{h\to0\\h>0}}\triangle_h(F)(x),\\
D_+(F)(x)&=\liminf_{\substack{h\to0\\h>0}}\triangle_h(F)(x),\\
D^-(F)(x)&=\limsup_{\substack{h\to0\\h<0}}\triangle_h(F)(x),\\
D_-(F)(x)&=\liminf_{\substack{h\to0\\h<0}}\triangle_h(F)(x).
\end{aligned}
$$

显然 $D_+\le D^+$ 且 $D_-\le D^-$。证明定理只需证明

- (i) 对几乎所有 $x$，$D^+(F)(x)<\infty$；
- (ii) 对几乎所有 $x$，$D^+(F)(x)\le D_-(F)(x)$。

事实上，若这两条成立，将 (ii) 应用于 $-F(-x)$ 而非 $F(x)$，便得到对几乎所有 $x$，$D^-(F)(x)\le D_+(F)(x)$。因此$$D^+\le D_-\le D^-\le D_+\le D^+<\infty \quad\text{几乎处处}.$$于是四个 Dini 数几乎处处都有限且相等，故 $F'(x)$ 几乎处处存在。

回忆我们假设 $F$ 在 $[a,b]$ 上递增、有界且连续。对固定的 $\gamma>0$，令$$E_\gamma=\{x:D^+(F)(x)>\gamma\}.$$首先断言 $E_\gamma$ 可测。（这一简单事实的证明概要见练习 14。）将推论 3.6 应用于函数 $G(x)=F(x)-\gamma x$，可知 $E_\gamma\subset\bigcup_k(a_k,b_k)$，且 $F(b_k)-F(a_k)\ge\gamma(b_k-a_k)$。因此$$m(E_\gamma)\le\sum_km((a_k,b_k)) \le\frac1\gamma\sum_k(F(b_k)-F(a_k)) \le\frac1\gamma(F(b)-F(a)).$$所以当 $\gamma\to\infty$ 时 $m(E_\gamma)\to0$。又对所有 $\gamma$ 都有 $\{x:D^+(F)(x)=\infty\}\subset E_\gamma$（原文此处误印为 $D^+(F)(x)<\infty$），这证明 $D^+(F)(x)<\infty$ 几乎处处。

取实数 $r,R$，满足 $R>r$，令$$E=\{x\in[a,b]:D^+(F)(x)>R\text{ 且 }r>D_-(F)(x)\}.$$只要证明 $m(E)=0$，就得到 $D^+(F)(x)\le D_-(F)(x)$ 几乎处处，因为此后可令 $R,r$ 在满足 $R>r$ 的有理数中取值。

为证明 $m(E)=0$，反设 $m(E)>0$，并导出矛盾。由于 $R/r>1$，可取开集 $\mathcal O$，使得 $E\subset \mathcal O\subset(a,b)$，且 $m(\mathcal O)<m(E)\,R/r$。将 $\mathcal O$ 写成两两不交开区间 $I_n$ 的并。固定 $n$，在区间 $-I_n$ 上将推论 3.6 应用于 $G(x)=-F(-x)+rx$。再关于原点反射，得到包含在 $I_n$ 中的一族两两不交开区间 $(a_k,b_k)$，并且$$F(b_k)-F(a_k)\le r(b_k-a_k).$$在每个区间 $(a_k,b_k)$ 上再将推论 3.6 应用于 $G(x)=F(x)-Rx$。由此得到开集 $\mathcal O_n=\bigcup_{k,j}(a_{k,j},b_{k,j})$，其中区间两两不交，且对每个 $j$ 都有 $(a_{k,j},b_{k,j})\subset(a_k,b_k)$，并满足$$F(b_{k,j})-F(a_{k,j})\ge R(b_{k,j}-a_{k,j}).$$利用 $F$ 递增可得

$$

\begin{aligned}
m(\mathcal O_n)
&=\sum_{k,j}(b_{k,j}-a_{k,j})\\
&\le\frac1R\sum_{k,j}(F(b_{k,j})-F(a_{k,j}))\\
&\le\frac1R\sum_k(F(b_k)-F(a_k))\\
&\le\frac rR\sum_k(b_k-a_k)
\le\frac rR\,m(I_n).
\end{aligned}
$$

注意 $\mathcal O_n\supset E\cap I_n$，因为对每个 $x\in E$ 都有 $D^+F(x)>R$ 且 $r>D_-F(x)$；当然 $I_n\supset \mathcal O_n$。现在对 $n$ 求和，得到$$m(E)=\sum_nm(E\cap I_n) \le\sum_nm(\mathcal O_n) \le\frac rR\sum_nm(I_n) =\frac rR\,m(\mathcal O)<m(E).$$严格不等式导致矛盾。故至少在 $F$ 连续的情形，定理 3.4 已得证。$\square$

若 $F$ 单调，关于等式 (6) 我们还可以进一步得到什么？

**推论 3.7**：若 $F$ 递增且连续，则 $F'$ 几乎处处存在。此外，$F'$ 可测、非负，并且$$\int_a^bF'(x)\,dx\le F(b)-F(a).$$特别地，若 $F$ 在 $\mathbb{R}$ 上有界，则 $F'$ 在 $\mathbb{R}$ 上可积。

*证明*：对 $n\ge1$，考虑差商$$G_n(x)=\frac{F(x+1/n)-F(x)}{1/n}.$$由前一定理，$G_n(x)\to F'(x)$ 几乎处处，特别地这说明 $F'$ 可测且非负。现在将 $F$ 连续延拓到整个 $\mathbb{R}$ 上。由 Fatou 引理（第二章引理 1.7），$$\int_a^bF'(x)\,dx\le\liminf_{n\to\infty}\int_a^bG_n(x)\,dx.$$只需注意到

$$

\begin{aligned}
\int_a^bG_n(x)\,dx
&=\frac1{1/n}\int_a^bF(x+1/n)\,dx
-\frac1{1/n}\int_a^bF(x)\,dx\\
&=\frac1{1/n}\int_{a+1/n}^{b+1/n}F(y)\,dy
-\frac1{1/n}\int_a^bF(x)\,dx\\
&=\frac1{1/n}\int_b^{b+1/n}F(x)\,dx
-\frac1{1/n}\int_a^{a+1/n}F(x)\,dx.
\end{aligned}
$$

由于 $F$ 连续，当 $n\to\infty$ 时，第一项和第二项分别趋于 $F(b)$ 和 $F(a)$。推论得证。$\square$

若允许任意连续递增函数，我们无法将推论中的不等式加强为等式；下面的重要例子表明这一点。

### Cantor–Lebesgue 函数

下面的简单构造给出连续函数 $F:[0,1]\to[0,1]$，它递增、满足 $F(0)=0,F(1)=1$，但 $F'(x)=0$ 几乎处处！因此 $F$ 是有界变差函数，却有$$\int_a^bF'(x)\,dx\ne F(b)-F(a).$$

考虑第一章第 1 节末描述的标准三进 Cantor 集 $\mathcal C\subset[0,1]$，并回忆$$\mathcal C=\bigcap_{k=0}^{\infty}C_k,$$其中每个 $C_k$ 都是 $2^k$ 个两两不交闭区间的并。例如，$C_1=[0,1/3]\cup[2/3,1]$。令 $F_1(x)$ 是 $[0,1]$ 上连续递增函数，满足 $F_1(0)=0$，当 $1/3\le x\le2/3$ 时 $F_1(x)=1/2$，$F_1(1)=1$，且 $F_1$ 在 $C_1$ 上为线性函数。类似地，令 $F_2(x)$ 连续且递增，并满足$$F_2(x)= \begin{cases} 0,&x=0,\\ 1/4,&1/9\le x\le2/9,\\ 1/2,&1/3\le x\le2/3,\\ 3/4,&7/9\le x\le8/9,\\ 1,&x=1, \end{cases}$$且 $F_2$ 在 $C_2$ 上为线性函数。见图 6。

![函数 F_2 的构造](images/第三章-图6.png)

图 6：$F_2$ 的构造。

如此构造得到连续递增函数列 $\{F_n\}_{n=1}^{\infty}$，显然满足$$|F_{n+1}(x)-F_n(x)|\le2^{-n-1}.$$因此 $\{F_n\}_{n=1}^{\infty}$ 一致收敛到连续极限函数 $F$，称为 **Cantor–Lebesgue 函数**（图 7）。<sup>6</sup>按构造，$F$ 递增，$F(0)=0,F(1)=1$，并且 $F$ 在 Cantor 集的补集的每个区间上为常数。由于 $m(\mathcal C)=0$，故 $F'(x)=0$ 几乎处处，正如所需。

![Cantor–Lebesgue 函数的图像](images/第三章-图7.png)

图 7：Cantor–Lebesgue 函数。

<sup>4</sup> 特别地，存在连续但处处不可微的函数。见第一册第 4 章，或下文第 7 章。

<sup>5</sup> 若 $[a,b]$ 的分割 $\widetilde{\mathcal P}$ 中包含分割 $\mathcal P$ 的每个点，就称 $\widetilde{\mathcal P}$ 是 $\mathcal P$ 的加细。

<sup>6</sup> 读者可以验证，此函数与第一章练习 2 中给出的函数一致。
