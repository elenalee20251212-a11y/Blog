---
title: "代数几何 II 2：平坦性"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-02
category: mathematics/algebraic-geometry/scholze-ag2
order: 2
---

# 2. 平坦性（2017-04-24）

我们先回忆一些定义。

**定义 2.1**：

1. 给定一个环 $A$ 和一个 $A$-模 $M$，如果函子 $-\otimes_A M$ 是正合的，就称 $M$（作为 $A$-模）是平坦的；
2. 如果 $\varphi:A\to B$ 是环映射，则称 $\varphi$ 是平坦的，如果通过 $\varphi$ 将 $B$ 看作 $A$-模后，$B$ 是平坦的 $A$-模；
3. 如果平坦环映射 $\varphi:A\to B$ 诱导的概形态射 $\operatorname{Spec}B\to\operatorname{Spec}A$ 是满射，则称 $\varphi$ 是忠实平坦的（德语为 treuflach）。

下面给出一些平坦模与平坦态射的例子。

**例 2.2（局部化）**：若 $S\subset A$ 是 $A$ 的乘法封闭子集，则 $A\to A[S^{-1}]$ 是平坦的。事实上，对任意 $A$-模 $M$，函子 $-\otimes_AA[S^{-1}]$ 由
$$
M\longmapsto M[S^{-1}]
$$
给出，而我们已经知道局部化是正合的（见上学期习题 6.3(i)）。

**例 2.3（滤过余极限）**：我们已经知道 $A$-模的滤过余极限是正合的。利用张量积与滤过余极限交换这一事实（可由伴随性得到），可知平坦模的滤过余极限仍然平坦（见上学期习题 3.4）。

可以把 $A$ 在 $S$ 处的局部化看成滤过余极限，从而联系前面的两个例子：
$$
A[S^{-1}]=\varinjlim_{s\in S}A[s^{-1}]。
$$
例如，上学期已经看到，对于任意 $f\in A$，$A[f^{-1}]$ 就是以下图表的余极限：
$$
A\xrightarrow{\cdot f}A\xrightarrow{\cdot f}A\xrightarrow{\cdot f}\cdots，
$$
其中所有映射都是乘以 $f$。

**定理 2.4（Lazard）**：一个 $A$-模平坦，当且仅当它是有限自由 $A$-模的滤过余极限。

**例 2.5（完备化）**：设 $A$ 是一个 Noether 环，$I\subset A$ 是一个理想，并令
$$
\widehat A=\varprojlim_n A/I^n
$$
为 $A$ 的 $I$-进完备化。则环映射 $A\to\widehat A$ 是平坦的。事实上，若 $M$ 是有限生成的 $A$-模，我们知道
$$
M\otimes_A\widehat A\cong\widehat M，
$$
并且 $M\mapsto\widehat M$ 是正合的（见 [8] 中引理 10.95.1 的第 (3) 部分）。另一方面，$M$ 是平坦的 $A$-模，当且仅当对每个有限生成理想 $I\subset A$，诱导映射
$$
I\otimes_A M\longrightarrow M
$$
是单射。将这里的 $M$ 取为 $A$，只需证明
$$
\widehat I\longrightarrow\widehat A
$$
是单射；而这正是上面提到的有限生成 $A$-模完备化的正合性。

**例 2.6**：设
$$
X=\operatorname{Spec}A=\bigcup_{i=1}^nD(f_i)
$$
是由某些 $f_i\in A$ 给出的覆盖。注意映射
$$
A\longrightarrow B=\prod_{i=1}^nA[f_i^{-1}]
$$
是忠实平坦的。事实上，$B$ 是平坦模的有限直和，因而平坦；而诱导映射
$$
\operatorname{Spec}B\longrightarrow\operatorname{Spec}A=X
$$
是满射，因为各个 $D(f_i)$ 覆盖 $X$。这里使用了阿贝尔范畴中有限直和与有限直积同构这一事实（见定义 9.2）。

**引理 2.7**：设 $\varphi:A\to B$ 是环映射，$M$ 是 $A$-模，$N$ 是 $B$-模。

1. 如果 $M$ 是平坦的 $A$-模，则 $M\otimes_A B$ 是平坦的 $B$-模；
2. 如果 $\varphi$ 是平坦的且 $N$ 是平坦的 $B$-模，则 $N$ 也是平坦的 $A$-模。

*证明*：对于第 1 部分，考虑函子图表（忽略自然同构）：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=7em,row sep=large]
B\text{-}\mathbf{Mod} \arrow[r,"-\otimes_B(B\otimes_A M)"] \arrow[d,"\mathrm{forg}"'] & B\text{-}\mathbf{Mod} \arrow[d,"\mathrm{forg}"] \\
A\text{-}\mathbf{Mod} \arrow[r,"-\otimes_A M"'] & A\text{-}\mathbf{Mod}
\end{tikzcd}
```
两个竖直遗忘函子都是正合的。注意，可以在阿贝尔群范畴中检验 $B$-模序列的正合性，因此只需在忘却到 $A$-模范畴后检验正合性。底部函子按假设正合，故顶部函子也正合。

第 2 部分的论证类似。考虑函子图表（同样忽略自然同构）：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=8em,row sep=large]
A\text{-}\mathbf{Mod} \arrow[r,"-\otimes_A B"] \arrow[d,"-\otimes_A N"'] & B\text{-}\mathbf{Mod} \arrow[d,"-\otimes_B N"] \\
A\text{-}\mathbf{Mod} & B\text{-}\mathbf{Mod} \arrow[l,"\mathrm{forg}"]
\end{tikzcd}
```
顶部和右侧函子按假设正合，而底部遗忘函子总是正合，因此左侧函子也正合。$\square$

我们希望在本讲中证明的主要命题如下。

**命题 2.8（平坦下降）**：若 $\varphi:A\to B$ 是忠实平坦的，$M$ 是一个 $A$-模，则
$$
M\text{ 平坦}\quad\Longleftrightarrow\quad M\otimes_A B\text{ 平坦}。
$$

将它应用于例 2.6，可知 $M$ 平坦，当且仅当每个 $M[f_i^{-1}]$ 是平坦的 $A[f_i^{-1}]$-模。因此，只需在由生成单位理想的元素所作的局部化上检验平坦性。

为了证明这个命题，我们需要以下引理。

**引理 2.9**：设 $\varphi:A\to B$ 是平坦环映射，$C^\bullet$ 是 $A$-模的整数分次复形，即对每个 $i\in\mathbb Z$ 有映射 $d:C^i\to C^{i+1}$，且 $d^2=0$。如果 $C^\bullet$ 正合，则 $C^\bullet\otimes_A B$ 正合。事实上，有
$$
H^*(C^\bullet\otimes_A B)\cong H^*(C^\bullet)\otimes_A B。
$$
反过来，如果 $\varphi$ 忠实平坦，那么 $C^\bullet\otimes_A B$ 正合也蕴含 $C^\bullet$ 正合。

看起来我们似乎不需要使用复形这一额外的一般性，但稍后会用到它。现在先回忆一些同调代数的定义和事实。

**回忆 2.10**：设 $C^\bullet$ 是 $A$-模复形。定义子模
$$
B^i\subset Z^i\subset C^i，
$$
其中 $B^i$ 是映射 $d:C^{i-1}\to C^i$ 的像，$Z^i$ 是映射 $d:C^i\to C^{i+1}$ 的核。由于 $d^2=0$，有 $B^i\subset Z^i$。复形 $C^\bullet$ 的上同调定义为
$$
H^i(C^\bullet)=Z^i/B^i。
$$
如果 $C^\bullet$ 是正合复形（也称无环复形），即对所有 $i$ 都有 $\ker d=\operatorname{im}d$，则 $Z^i=B^i$，从而对所有 $i\in\mathbb Z$ 都有 $H^i(C^\bullet)=0$。

*证明（引理 2.9）*：引理的第一部分是以下两个短正合列的形式推论：
$$
0\longrightarrow Z^i\longrightarrow C^i\longrightarrow B^{i+1}\longrightarrow0，
$$
$$
0\longrightarrow B^i\longrightarrow Z^i\longrightarrow H^i\longrightarrow0。
$$
与平坦的 $A$-模 $B$ 张量后，仍然得到短正合列
$$
0\longrightarrow Z^i\otimes_A B\longrightarrow C^i\otimes_A B
\longrightarrow B^{i+1}\otimes_A B\longrightarrow0，\tag{2.11}
$$
以及
$$
0\longrightarrow B^i\otimes_A B\longrightarrow Z^i\otimes_A B
\longrightarrow H^i\otimes_A B\longrightarrow0。\tag{2.12}
$$
序列 (2.11) 表明 $B^{i+1}\otimes_A B$ 是映射 $d\otimes_A B$ 的像，而该映射的核为 $Z^i\otimes_A B$。序列 (2.12) 表明 $H^i(C^\bullet)\otimes_A B$ 同构于 $Z^i\otimes_A B$ 除以 $B^i\otimes_A B$，这按定义就是 $H^i(C^\bullet\otimes_A B)$。

对于逆命题，注意
$$
H^i(C^\bullet\otimes_A B)\cong H^i(C^\bullet)\otimes_A B。
$$
因此，令 $M=H^i(C^\bullet)$，只需证明 $M\otimes_A B=0$ 蕴含 $M=0$。反设 $M\ne0$，取 $0\ne x\in M$，令 $I\subset A$ 为 $x$ 的湮灭子。于是有单射 $A/I\hookrightarrow M$，由平坦性得到单射
$$
B/IB\hookrightarrow M\otimes_A B。
$$
另一方面，考虑交换图表
```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}(B/IB) \arrow[r] \arrow[d] & \operatorname{Spec}(A/I) \arrow[d,hook] \\
\operatorname{Spec}B \arrow[r] & \operatorname{Spec}A
\end{tikzcd}
```
底部映射是满射，右侧映射是闭浸入，因此左侧映射也必须是闭浸入，并且顶部映射是满射。这说明 $B/IB\ne0$，与单射 $B/IB\hookrightarrow M\otimes_A B=0$ 矛盾。于是逆命题成立。

现在证明命题 2.8。设
$$
0\longrightarrow N'\longrightarrow N\longrightarrow N''\longrightarrow0
$$
是 $A$-模的正合列。我们需要证明与 $-\otimes_A M$ 张量后仍然正合。由于 $\varphi$ 忠实平坦，根据引理 2.9，只需在再与 $B$ 张量后检验正合性。于是归结为证明
$$
0\longrightarrow N'\otimes_A M\otimes_A B
\longrightarrow N\otimes_A M\otimes_A B
\longrightarrow N''\otimes_A M\otimes_A B\longrightarrow0
$$
正合。然而 $M\otimes_A B$ 是平坦的 $B$-模，因此由引理 2.7，它也是平坦的 $A$-模，结论随即得到。$\square$

现在把这些结果推广到概形语言。

**命题 2.13（定义/命题）**：设 $X$ 是一个概形，$M$ 是 $X$ 上的拟凝聚 $\mathcal O_X$-模层。以下条件等价：

1. 对每个仿射开集 $U=\operatorname{Spec}A\subset X$，$M(U)$ 是平坦的 $\mathcal O_X(U)$-模；
2. 存在一个仿射开覆盖 $U_i=\operatorname{Spec}A_i$，使得每个 $M(U_i)$ 都是平坦的 $A_i$-模。

*证明*：$(1)\Rightarrow(2)$ 显然。反过来，设 $X=\bigcup_iU_i$，其中 $U_i=\operatorname{Spec}A_i$，并且 $M(U_i)$ 是平坦的 $A_i$-模。为简单起见，先固定其中一个 $U_i$，记为 $U=\operatorname{Spec}A$，于是 $M(U)$ 是平坦的 $A$-模。若 $f\in A$，且
$$
V=\operatorname{Spec}A[f^{-1}]=D_U(f)\subset U，
$$
则由拟凝聚性
$$
M(V)=M(U)\otimes_AA[f^{-1}]，
$$
故 $M(V)$ 是平坦的 $A[f^{-1}]=\mathcal O_X(V)$-模。这些主开集构成 $U$ 的拓扑基，因而也构成 $X$ 的拓扑基。

因此，若 $\operatorname{Spec}A'=U'\subset X$ 是任意仿射开集，可以找到 $f'_1,\ldots,f'_n\in A'$，使
$$
D_{U'}(f'_i)=D_{U_i}(f_i)\subset U_i
$$
对某些 $U_i,f_i$ 成立。于是
$$
M(D_{U'}(f'_i))=M(U')\otimes_{A'}A'[f_i'^{-1}]
$$
是平坦的 $A'[f_i'^{-1}]$-模。由于映射
$$
A'\longrightarrow\prod_{i=1}^nA'[f_i'^{-1}]
$$
忠实平坦，根据平坦下降，$M(U')$ 是平坦的 $A'$-模。$\square$

现在定义概形的平坦态射。

**命题 2.14（定义/命题）**：概形态射 $f:Y\to X$ 称为平坦的，当且仅当以下等价条件成立：

1. 对于 $Y$ 中映射到 $X$ 中仿射开集的每个仿射开集 $V=\operatorname{Spec}B\subset Y$，若其映射到 $U=\operatorname{Spec}A\subset X$，则 $A\to B$ 是平坦的；
2. 存在 $Y$ 的一个仿射开覆盖 $V=\operatorname{Spec}B$，每个 $V$ 都映射到 $X$ 的某个仿射开集 $U=\operatorname{Spec}A$，且相应的 $A\to B$ 是平坦的。

*证明*：同样，其中一个方向是显然的。对另一个方向，先证明缩小 $U$ 和 $V$ 后映射仍然平坦，再证明仿射情形，最后将结论粘合起来。

由于局部化是平坦的，可以把 $U$ 缩小为其开子集；由于平坦映射的复合仍然平坦，可以把 $V$ 缩小为其开子集。现在设
$$
f:Y=\operatorname{Spec}B\longrightarrow X=\operatorname{Spec}A
$$
是仿射概形的映射，并且存在由主开集组成的覆盖，使限制后的映射都是平坦的。于是存在覆盖
$$
Y=\bigcup_{i=1}^nD(g_i)
$$
使得 $A\to B[g_i^{-1}]$ 对 $i=1,\ldots,n$ 都平坦。给定 $A$-模的短正合列
$$
0\longrightarrow M'\longrightarrow M\longrightarrow M''\longrightarrow0，
$$
我们要证明与 $-\otimes_AB$ 作用后仍然正合。映射
$$
B\longrightarrow\prod_{i=1}^nB[g_i^{-1}]
$$
是忠实平坦的，所以可以在与右侧乘积环张量后检验正合性。这由平坦下降以及各个 $B[g_i^{-1}]$ 在 $A$ 上平坦立即得到。这里，事先得到的只是 $A[f_i^{-1}]\to B[g_i^{-1}]$ 的平坦性；但 $A\to A[f_i^{-1}]$ 本身也平坦。

**注 2.15**：在 [5] 中，Grothendieck 对态射 $f:Y\to X$ 以及 $Y$ 上的拟凝聚层 $N$ 定义了“$N$ 在 $\mathcal O_X$ 上平坦”。当 $Y=X$ 时，这个定义恢复拟凝聚层的平坦性；当 $N=\mathcal O_Y$ 时，它恢复态射 $f$ 的平坦性。我们将在需要时于定义 16.1 中考虑这一更一般的方法。

我们还需要以下结果，但不在这里证明。

**命题 2.16**：令 $\mathcal P$ 为所有平坦概形态射组成的类，则 $\mathcal P$ 对复合封闭，并且满足底变换、乘积、源上的局部性以及目标上的局部性。这是 [2] 中的命题 14.3。

注意，这是目前为止定义的第一个在源上局部的态射类。这基本上是定义直接带来的。事实上，这些态射在目标上也局部，这意味着上述其他性质都可以在仿射概形上证明。

现在我们开始讨论忠实平坦下降。先回忆上学期的以下命题（见 [7] 的推论 11.10）。

**命题 2.17**：函子
$$
M\longmapsto M_i=M[f_i^{-1}]
$$
从 $A$-模范畴到如下范畴是一个等价：其对象是由 $A[f_i^{-1}]$-模 $M_i$ 组成的族，以及同构
$$
\alpha_{ij}:M_i[f_j^{-1}]\longrightarrow M_j[f_i^{-1}]
$$
并满足余循环条件。

接下来要做的是把上述命题看作一个更一般命题的特殊情形。一般命题处理忠实平坦映射，而上面的命题只处理忠实平坦映射
$$
A\longrightarrow\prod_{i=1}^nA[f_i^{-1}]。
$$

**定理 2.18**：设 $\varphi:A\to B$ 是忠实平坦映射。则 $A$-模范畴等价于以下范畴：其对象为一个 $B$-模 $N$，以及一个 $B\otimes_A B$-模同构
$$
\alpha:N\otimes_A B\xrightarrow{\sim}B\otimes_A N，
$$
并满足交换图表
```tikz {embedFontCss=true}
\begin{tikzcd}
N\otimes_A B\otimes_A B
\arrow[r,"\alpha\otimes_A\operatorname{id}_B"]
\arrow[d,"\alpha"'] &
B\otimes_A N\otimes_A B
\arrow[d,"\operatorname{id}_B\otimes_A\alpha"] \\
B\otimes_A B\otimes_A N
\arrow[r,equal] &
B\otimes_A B\otimes_A N
\end{tikzcd}
```
其中图中的对角 $\alpha$ 是交换 $N$ 与 $B\otimes_A B$ 的张量因子所得的映射。

所得函子 $F$ 把一个 $A$-模 $M$ 送到
$$
(N=B\otimes_A M,\alpha_{\mathrm{can}})，
$$
其中同构是规范同构
$$
\alpha_{\mathrm{can}}:N\otimes_A B
=B\otimes_A M\otimes_A B
\xrightarrow{\sim}B\otimes_A B\otimes_A M
=B\otimes_A N。
$$

**注 2.19**：这个函子有一个右伴随。我们将利用它证明上面的等价。右伴随定义为
$$
(N,\alpha)\longmapsto
\operatorname{Eq}\left(N\rightrightarrows B\otimes_A N\right)
=\{n\in N\mid \alpha(n\otimes1)=1\otimes n\}，
$$
其中上方映射为 $n\mapsto1\otimes n$，下方映射为 $n\mapsto\alpha(n\otimes1)$。

事实上，给定任意 $A$-模 $M$ 和对象 $(N,\alpha)$，可以直接检查伴随所需的自然 Hom 集同构：
$$
\begin{aligned}
\operatorname{Hom}_{B}\bigl((M\otimes_A B,\alpha_{\mathrm{can}}),(N,\alpha)\bigr)
&\cong
\operatorname{Hom}_{A}\left(M,\operatorname{Eq}\left(N\rightrightarrows B\otimes_A N\right)\right)。
\end{aligned}
$$
左侧由满足相容条件的 $B$-线性映射 $f:M\otimes_A B\to N$ 组成；相容条件是
$$
\alpha\circ(f\otimes_A\operatorname{id}_B)
=(\operatorname{id}_B\otimes_A f)\circ\alpha_{\mathrm{can}}。
$$
它等价于限制到 $M$ 后的映射 $f':M\to N$ 满足 $f'(M)\subset\operatorname{Eq}(N\rightrightarrows B\otimes_A N)$。

为了证明定理 2.18，我们需要证明上述伴随的单位和余单位都是同构。也就是说，需要证明：

1. 对每个 $A$-模 $M$，映射
   $$
   M\longrightarrow
   \operatorname{Eq}\left(B\otimes_A M\rightrightarrows B\otimes_A B\otimes_A M\right)
   $$
   是同构；
2. 对每个满足余循环条件的对象 $(N,\alpha)$，若
   $$
   M=\operatorname{Eq}\left(N\rightrightarrows B\otimes_A N\right)，
   $$
   则映射
   $$
   M\otimes_A B\longrightarrow N
   $$
   是同构。

第一部分称为伴随的单位，第二部分称为伴随的余单位。$\square$



