---
title: "代数几何 II 18：Ext 函子与 Serre 对偶"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-18
category: mathematics/algebraic-geometry/scholze-ag2
order: 18
---

# 18. Ext 函子与 Serre 对偶

回忆定理 17.14；从某种意义上说，它是代数的 Poincaré 对偶。今天我们将重点研究定理 17.14 中的这些 Ext 群，并由此得到自然配对。令 $\mathcal A$ 是一个有足够多内射对象的阿贝尔范畴（例如概形 $X$ 上的 $\mathcal O_X$-模范畴）。

**定义 18.1**：函子
$$
\operatorname{Ext}_{\mathcal A}^i(X,-):\mathcal A\longrightarrow\mathbf{Ab}
$$
是函子 $\operatorname{Hom}_{\mathcal A}(X,-)$ 的第 $i$ 个右导出函子，其中 $X\in\mathcal A$。

回忆下面的子范畴与等价关系：
$$
\begin{aligned}
D^+(\mathcal A)&=K^+(\mathcal A)/\{\text{quasi-isomorphisms}\}，\\
D(\mathcal A)&=K(\mathcal A)/\{\text{quasi-isomorphisms}\}。
\end{aligned}
$$
并且回忆我们在定理 11.6 中看到
$$
D^+(\mathcal A)\simeq K^+(\operatorname{Inj}(\mathcal A))。
$$
事实上，若 $X^\bullet\in C(\mathcal A)$ 是任意复形，$I^\bullet\in C^+(\operatorname{Inj}(\mathcal A))$，则
$$
\operatorname{Hom}_{D(\mathcal A)}(X^\bullet,I^\bullet)=\operatorname{Hom}_{C(\mathcal A)}(X^\bullet,I^\bullet)/\text{homotopy}。
$$

其要点是：在关于内射复形的所有引理（第 10、11 讲）中，实际上只需要目标是内射的。

映射到内射对象，以及从投射对象映出，具有良好的性质。

若 $X$ 是 $\mathcal A$ 中的任意对象，$i\in\mathbb Z$，则有一个复形 $X[i]$，它只有一个非零项 $X$，并且集中在次数 $-i$。对一个复形 $C$，定义 $C[i]$ 为将 $C$ 向左平移 $-i$，同时微分乘以符号 $(-1)^i$。这给出函子
$$
D(\mathcal A)\longrightarrow D(\mathcal A)，
$$
我们希望分析 $D(\mathcal A)$ 中指向这个函子像中的对象、以及从其像中的对象出发的映射。

**命题 18.2**：若 $X,Y\in\mathcal A$，则
$$
\operatorname{Hom}_{D(\mathcal A)}(X,Y[i])=
\begin{cases}
\operatorname{Ext}_{\mathcal A}^i(X,Y),&i\ge0，\\
0,&i<0。
\end{cases}
$$

*证明*：取 $Y\hookrightarrow I^\bullet$ 为 $Y$ 的内射分解，于是在 $D(\mathcal A)$ 中 $Y\simeq I^\bullet$。于是
$$
\begin{aligned}
\operatorname{Hom}_{D(\mathcal A)}(X,Y[i])
&\simeq\operatorname{Hom}_{D(\mathcal A)}(X,I^\bullet[i])\\
&\simeq\operatorname{Hom}_{C(\mathcal A)}(X,I^\bullet)/\text{homotopy}。
\end{aligned}
$$
这些复形之间的映射是什么？它只是范畴 $\mathcal A$ 中的一个映射 $X\to I^i$，满足复合
$$
X\longrightarrow I^i\longrightarrow I^{i+1}
$$
为零，并且要模掉同伦。因此这正是
$$
\frac{\ker\bigl(\operatorname{Hom}_{\mathcal A}(X,I^i)\to\operatorname{Hom}_{\mathcal A}(X,I^{i+1})\bigr)}{\operatorname{im}\bigl(\operatorname{Hom}_{\mathcal A}(X,I^{i-1})\to\operatorname{Hom}_{\mathcal A}(X,I^i)\bigr)}，
$$
按定义这就是 $\operatorname{Ext}_{\mathcal A}^i(X,Y)$。 $\square$

注意，这个命题使我们即使在 $\mathcal A$ 没有足够多内射对象时，也能在阿贝尔范畴 $\mathcal A$ 中定义 Ext。还要注意，移位函子 $X\mapsto X[1]$ 是 $C(\mathcal A)$ 和 $D(\mathcal A)$ 上的自等价。因此对所有 $X,Y\in\mathcal A$ 以及 $i,j\in\mathbb Z$，有
$$
\operatorname{Hom}_{D(\mathcal A)}(X[i],Y[j])
\simeq\operatorname{Hom}_{D(\mathcal A)}(X,Y[j-i])=
\begin{cases}
\operatorname{Ext}_{\mathcal A}^{j-i}(X,Y),&j\ge i，\\
0,&j<i。
\end{cases}
$$

**推论 18.3**：给定 $X,Y,Z\in\mathcal A$ 以及 $i,j\in\mathbb Z$，存在自然的双线性配对
$$
\operatorname{Ext}_{\mathcal A}^i(X,Y)\times\operatorname{Ext}_{\mathcal A}^j(Y,Z)\longrightarrow\operatorname{Ext}_{\mathcal A}^{i+j}(X,Z)。
$$

*证明*：左边只是
$$
\operatorname{Hom}_{D(\mathcal A)}(X,Y[i])\times\operatorname{Hom}_{D(\mathcal A)}(Y[i],Z[i+j])，
$$
对其施加复合，得到映射到
$$
\operatorname{Hom}_{D(\mathcal A)}(X,Z[i+j])\simeq\operatorname{Ext}_{\mathcal A}^{i+j}(X,Z)
$$
中的映射。 $\square$

正如 $\mathcal A$ 是 $R$-模范畴时一样，$\operatorname{Ext}_{\mathcal A}^1(X,Y)$ 有一个显式描述，这也解释了这个函子的名称。

**命题 18.4**：对 $X,Y\in\mathcal A$，群 $\operatorname{Ext}_{\mathcal A}^1(X,Y)$ 可以与如下形式的扩张的同构类对应：
$$
0\longrightarrow Y\longrightarrow Z\longrightarrow X\longrightarrow0，
$$
其中 $Z\in\mathcal A$；当存在一个同构 $Z\to Z'$ 与 $Y$、$X$ 之间的所有映射相容时，称两个扩张同构。

*证明*：令 $\operatorname{YExt}_{\mathcal A}^1(X,Y)$ 表示扩张的同构类。存在自然映射
$$
\alpha:\operatorname{YExt}_{\mathcal A}^1(X,Y)\longrightarrow\operatorname{Ext}_{\mathcal A}^1(X,Y)，
$$
它将扩张 $0\to Y\to Z\to X\to0$ 送到与该短正合列的 Ext 长正合列中的恒等映射 $\operatorname{id}_X$ 对应的连接元 $\delta(\operatorname{id}_X)$：
$$
\cdots\longrightarrow\operatorname{Hom}_{\mathcal A}(X,X)\xrightarrow{\delta}\operatorname{Ext}_{\mathcal A}^1(X,Y)\longrightarrow\cdots。
$$
显然，这在扩张的同构类下良定义。

首先注意 $\alpha$ 是单射：如果 $\delta(\operatorname{id}_X)=0$，那么 $\operatorname{id}_X:X\to X$ 可以提升为一个映射 $X\to Z$，所以相应的正合列分裂，即它在 $\operatorname{YExt}_{\mathcal A}^1(X,Y)$ 中为零。

下面证明满射性。先取嵌入 $Y\hookrightarrow I$，其中 $I$ 是内射对象；取余核得到短正合列
$$
0\longrightarrow Y\longrightarrow I\longrightarrow Q\longrightarrow0。
$$
相应的上同调长正合列为
$$
\cdots\longrightarrow\operatorname{Hom}_{\mathcal A}(X,Q)\longrightarrow\operatorname{Ext}_{\mathcal A}^1(X,Y)\longrightarrow\operatorname{Ext}_{\mathcal A}^1(X,I)。
$$
最后一项为零，因为 $I$ 是内射对象。因此给定 $\operatorname{Ext}_{\mathcal A}^1(X,Y)$ 中的元素，可以得到一个映射 $X\to Q$。作拉回，令
$$
Z=I\times_QX，
$$
则有如下带正合行的交换图：
```tikz {embedFontCss=true}
\begin{tikzcd}
0 \arrow[r] & Y \arrow[r] \arrow[d,"="'] & Z \arrow[r] \arrow[d] & X \arrow[r] \arrow[d] & 0 \\
0 \arrow[r] & Y \arrow[r] & I \arrow[r] & Q \arrow[r] & 0
\end{tikzcd}
```
这给出了一个属于 $\operatorname{YExt}_{\mathcal A}^1(X,Y)$ 的元素，并且其像正是给定元素。 $\square$

现在对 Ext 函子作一个相当形式化的论证。

**命题 18.5**：设 $X\in\mathcal A$，并给定 $\mathcal A$ 中的短正合列
$$
0\longrightarrow Y'\longrightarrow Y\longrightarrow Y''\longrightarrow0。
$$
则有如下两个长正合列：
$$
0\longrightarrow\operatorname{Hom}_{\mathcal A}(X,Y')\longrightarrow\operatorname{Hom}_{\mathcal A}(X,Y)\longrightarrow\operatorname{Hom}_{\mathcal A}(X,Y'')\longrightarrow\operatorname{Ext}_{\mathcal A}^1(X,Y')\longrightarrow\cdots，
$$
以及
$$
0\longrightarrow\operatorname{Hom}_{\mathcal A}(Y'',X)\longrightarrow\operatorname{Hom}_{\mathcal A}(Y,X)\longrightarrow\operatorname{Hom}_{\mathcal A}(Y',X)\longrightarrow\operatorname{Ext}_{\mathcal A}^1(Y'',X)\longrightarrow\cdots。
$$

*证明*：第一条长正合列来自函子 $\operatorname{Ext}_{\mathcal A}^i(X,-)$ 是右导出函子这一事实，所以它是一个 $\delta$-函子。对于第二条序列，取 $X\hookrightarrow I^\bullet$ 为内射分解，则有如下带正合行的图：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large,row sep=large]
& 0 \arrow[d] & 0 \arrow[d] & \\
0 \arrow[r] & \operatorname{Hom}_{\mathcal A}(Y'',I^0) \arrow[r] \arrow[d] & \operatorname{Hom}_{\mathcal A}(Y'',I^1) \arrow[r] \arrow[d] & \cdots \\
0 \arrow[r] & \operatorname{Hom}_{\mathcal A}(Y,I^0) \arrow[r] \arrow[d] & \operatorname{Hom}_{\mathcal A}(Y,I^1) \arrow[r] \arrow[d] & \cdots \\
0 \arrow[r] & \operatorname{Hom}_{\mathcal A}(Y',I^0) \arrow[r] \arrow[d] & \operatorname{Hom}_{\mathcal A}(Y',I^1) \arrow[r] \arrow[d] & \cdots \\
& 0 & 0 &
\end{tikzcd}
```
这个图实际上列也正合，因为取值到内射对象的 $\operatorname{Hom}_{\mathcal A}$ 是正合的。由此得到复形的短正合列，进而得到上同调长正合列。 $\square$

**命题 18.6**：若 $\mathcal A$ 有足够多投射对象，则 $\operatorname{Ext}_{\mathcal A}^i(-,X)$ 是函子
$$
\operatorname{Hom}_{\mathcal A}(-,X):\mathcal A^{\mathrm{op}}\longrightarrow\mathbf{Ab}
$$
的第 $i$ 个右导出函子。

*证明*：命题 18.5 的第二条长正合列说明这是一个 $\delta$-函子，所以只需证明它也是可消去的。为此，只需证明当 $Y\in\mathcal A$ 是投射对象时，$i>0$ 有
$$
\operatorname{Ext}_{\mathcal A}^i(Y,X)=0。
$$
当 $i=1$ 时，由命题 18.4，$\operatorname{Ext}_{\mathcal A}^1(Y,X)=0$，因为所有短正合列
$$
0\longrightarrow X\longrightarrow Z\longrightarrow Y\longrightarrow0
$$
都因 $Y$ 投射而分裂。对 $i>1$，取短正合列
$$
0\longrightarrow X\longrightarrow I\longrightarrow Q\longrightarrow0，
$$
其中 $I$ 是内射对象，并考察相应的长正合列
$$
\cdots\longrightarrow\operatorname{Ext}_{\mathcal A}^{i-1}(Y,Q)\longrightarrow\operatorname{Ext}_{\mathcal A}^{i}(Y,X)\longrightarrow\operatorname{Ext}_{\mathcal A}^{i}(Y,I)\longrightarrow\cdots。
$$
第一项由归纳假设为零，最后一项因为 $I$ 内射而为零。 $\square$

这个命题在使用 $\mathcal O_X$-模范畴时并不十分有用，因为该范畴不总是有足够多投射对象；但 $R$-模范畴总是有足够多投射对象，因此仍有帮助。现在专门化到我们的情形。考虑推论 18.3 的配对，令 $\mathcal A$ 为 $\mathcal O_X$-模范畴，$i=d-j$，$X=\mathcal O_X$，$Y=\xi$ 为某个相干层，$Z=\omega_X$ 为对偶化层。于是有
$$
H^{d-i}(X,\xi)\times\operatorname{Ext}_X^i(\xi,\omega_X)\simeq\operatorname{Ext}_X^{d-i}(\mathcal O_X,\xi)\times\operatorname{Ext}_X^i(\xi,\omega_X)\longrightarrow\operatorname{Ext}_X^d(\mathcal O_X,\omega_X)=H^d(X,\omega_X)。
$$

在处理这个配对之前，先在 $k=\mathbb C$ 且 $d=1$ 的情形考察同构 $H^d(X,\omega_X)\simeq k$。这个例子包含了在一般情形中消失的大量几何内容。

设 $X$ 是 $\mathbb C$ 上的射影光滑连通曲线，于是称 $X(\mathbb C)$ 为一个（紧致）黎曼曲面。下面这段小讨论的目标，是构造一个自然映射
$$
H^1(X,\Omega^1_{X/\mathbb C})\longrightarrow\mathbb C。
$$
令
$$
\Delta^*=\{z\in\mathbb C\mid0<|z|<1\}
$$
是 $\mathbb C$ 中穿孔的开单位圆盘。如果存在某个 $n\ge1$，使得 $f(z)z^n$ 能延拓为
$$
\Delta=\{z\in\mathbb C\mid |z|<1\}
$$
上的全纯函数，则称 $f:\Delta^*\to\mathbb C$ 在 $0$ 处亚纯。这等价于存在 $n\ge1$，使得当 $|z|\to0$ 时
$$
|f(z)|<|z^{-n}|，
$$
这是由 Riemann 有界全纯函数延拓穿孔处的理论得到的。令 $\omega=f(z)\,dz$ 是 $\Delta^*$ 上的亚纯微分形式，即 $f(z)$ 是 $\Delta^*$ 上的亚纯函数。

**定义 18.7**：若
$$
f(z)=\sum_{n=-N}^{\infty}a_nz^n，\qquad a_n\in\mathbb C，
$$
并满足一定的增长条件，则定义 $\omega$ 在 $0$ 处的留数为
$$
\operatorname{res}_{z=0}\omega=a_{-1}\in\mathbb C。
$$

起初并不清楚这个定义在坐标变换（例如 $z\mapsto z+z^2$）下是不变的；后者在 $0$ 附近的小圆盘上是一个自同构。

**定理 18.8（柯西留数定理）**：设 $\gamma:[0,1]\to\mathbb C$ 是围绕 $0$ 的小光滑圆周，例如 $t\mapsto e^{2\pi it}$，则
$$
\int_\gamma\omega=2\pi i\operatorname{res}_{z=0}\omega。
$$

*证明*：直接计算得到
$$
\begin{aligned}
\int_\gamma\omega
&=\int_0^1f(e^{2\pi it})\,d(e^{2\pi it})\\
&=\sum_{n=-N}^{\infty}a_n\int_0^1e^{2\pi it(n+1)}2\pi i\,dt\\
&=2\pi ia_{-1}。
\end{aligned}
$$
第二个等式使用了某个分析中的收敛性结果，并且当 $m\ne0$ 时 $\int_0^1e^{2\pi itm}dt=0$，当 $m=0$ 时该积分为 $1$。再作一些复分析，可以证明这个积分在小扰动下不变。 $\square$

**推论 18.9**：将 Laurent 级数送到其 $a_{-1}$ 的映射
$$
\mathbb C((z))\,dz\longrightarrow\mathbb C
$$
在由
$$
z\longmapsto b_1z+b_2z^2+\cdots，\qquad b_1\in\mathbb C^\times，\quad b_i\in\mathbb C\ (i\ge2)
$$
给出的 $\mathbb C((z))=\Omega^1_{\Delta^*}$ 的自同构下不变。

这件事起初只对所有这些级数都收敛时成立，但这些级数在这里是稠密的。对任意域同样有这个陈述，不过经典证明至少会将问题化归到 $\mathbb C$ 上的情形（见习题 12.4）。

回到 $\mathbb C$ 上的曲线 $X$。取两个不同点 $x,y\in X$，令
$$
U=X\setminus\{x\}=\operatorname{Spec}A，\qquad V=X\setminus\{y\}=\operatorname{Spec}B。
$$
这是一个仿射开覆盖。由 Mayer–Vietoris，上同调 $H^1(X,\Omega^1_{X/\mathbb C})$ 由下面映射的余核计算：
$$
\Omega^1_{A/\mathbb C}\oplus\Omega^1_{B/\mathbb C}\longrightarrow\Omega^1_{D/\mathbb C}，
$$
其中 $U\cap V=\operatorname{Spec}D$。可以把 $\Omega^1_{D/\mathbb C}$ 看作 $X(\mathbb C)\setminus\{x,y\}$ 上的微分形式，它们在 $x,y$ 处允许亚纯。我们有两个映射 $\Omega^1_{D/\mathbb C}\to\mathbb C$，分别取在 $x$ 或 $y$ 处的留数。下面的引理说明它们只相差一个符号。

**引理 18.10**：在上述设置下，有
$$
\operatorname{res}_x+\operatorname{res}_y=0:\Omega^1_{D/\mathbb C}\longrightarrow\mathbb C。
$$

*证明*：取某个 $z\in X(\mathbb C)$，并令 $\omega\in\Omega^1_{D/\mathbb C}$。沿着某个小圆盘的边界 $\gamma$ 积分，该圆盘包含 $z$ 但不含 $x,y$。由于 $\gamma$ 不包含 $\omega$ 的任何极点，
$$
\int_\gamma\omega=0；
$$
但改变 $\gamma$ 的方向得到
$$
0=-\int_\gamma\omega=2\pi i(\operatorname{res}_x\omega+\operatorname{res}_y\omega)。
$$
这就证明了结论。 $\square$

该引理的一个推论如下。

**推论 18.11**：映射
$$
\operatorname{res}_x:\Omega^1_{D/\mathbb C}\longrightarrow\mathbb C
$$
在 $\Omega^1_{A/\mathbb C}\oplus\Omega^1_{B/\mathbb C}$ 的像上为零，因此下降为映射
$$
H^1(X,\Omega^1_{X/\mathbb C})\longrightarrow\mathbb C。
$$

*证明*：对于 $\Omega^1_{B/\mathbb C}$，这显然成立，因为其元素在 $x$ 处全纯，且 $\operatorname{res}_x=-\operatorname{res}_y$；对于 $\Omega^1_{A/\mathbb C}$ 也有类似证明。 $\square$

这种构造联系了对偶性的映射；Hartshorne 的《Residues and Duality》在一般情形中完整发展了它。现在给出定理 17.14 的一个简短证明概要。

*定理 17.14 的证明概要*：设 $X$ 是射影概形（这是论证真正需要的假设）。分三步进行。

1. 令 $X=\mathbb P_k^n$。此时
   $$
   \omega_X=\mathcal O(-n-1)，\qquad H^n(\mathbb P_k^n,\mathcal O(-n-1))\simeq k。
   $$
   然后利用归约论证，将问题化归到 $\xi=\mathcal O(d)$ 且 $d>0$ 的情形；在这个情形中同样可以作显式计算。这给出 $\mathbb P_k^n\to\operatorname{Spec}k$ 的对偶性。

2. 一般地，取闭浸入 $i:X\hookrightarrow\mathbb P_k^n$。我们知道
   $$
   \begin{aligned}
   \operatorname{Ext}_{\mathbb P_k^n}^j(i_*\xi,\omega_{\mathbb P_k^n})\times H^{n-j}(\mathbb P_k^n,i_*\xi)
   &\simeq\operatorname{Ext}_{\mathbb P_k^n}^j(i_*\xi,\omega_{\mathbb P_k^n})\times H^{n-j}(X,\xi)\\
   &\longrightarrow k
   \end{aligned}
   $$
   是一个完美配对。剩下要识别
   $$
   \operatorname{Ext}_{\mathbb P_k^n}^{j+n-d}(i_*\xi,\omega_{\mathbb P_k^n})\simeq\operatorname{Ext}_X^j(\xi,\omega_X)。
   $$
   这给出闭浸入 $i:X\hookrightarrow\mathbb P_k^n$ 的对偶性。

3. 前两步结合起来，给出 $X\to\operatorname{Spec}k$ 的对偶性。

这是一个标准的嵌入技巧，用来证明 Poincaré 对偶和 Grothendieck–Hirzebruch–黎曼–洛赫定理。
