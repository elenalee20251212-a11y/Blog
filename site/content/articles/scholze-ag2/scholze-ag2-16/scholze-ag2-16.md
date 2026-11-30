---
title: "代数几何 II 16：广义底变换与导出张量"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-16
category: mathematics/algebraic-geometry/scholze-ag2
order: 16
---

# 16. 广义底变换与导出张量积

设 $f:X\to Y$ 和 $g:Y'\to Y$ 是概形的态射，其中 $f$ 是拟紧拟分离的，$M$ 是 $X$ 上的拟凝聚层。记 $f':X'\to Y'$ 为 $f$ 沿 $g$ 的底变换。今天要问的问题是：构造 15.6 中的典范映射
$$
g^*R^if_*M\longrightarrow R^if'_*g'^*M
$$
什么时候是同构？

不妨设 $Y'=\operatorname{Spec}A'$ 和 $Y=\operatorname{Spec}A$ 都是仿射概形。于是问题改写为：什么时候映射
$$
H^i(X,M)\otimes_AA'\longrightarrow H^i(X',g'^*M)
$$
是同构？最有趣的情形是 $Y'=\operatorname{Spec}k(y)$，其中 $y\in Y$。上次我们证明了定理 15.7，它说明如果 $g$ 是概形的平坦态射，那么上述映射是同构。

然而，除非 $y$ 是一般点且 $Y$ 在 $y$ 处约化，否则这通常不包含 $Y'=\operatorname{Spec}k(y)$ 的情形。若希望得到底变换结果，就需要某种平坦性假设；但这要求引入导出张量积
$$
-\otimes^{\mathrm L}-，
$$
即函子 $-\otimes-$ 的左导出函子。这种方法需要在导出概形中表述，从而进入导出代数几何的领域。如果只想研究通常的代数几何，就需要假设
$$
-\otimes^{\mathrm L}-=-\otimes-，
$$
这相当于施加平坦性假设。现在开始这种新的方法。

**定义 16.1**：设 $f:X\to Y$ 是概形的态射，$M$ 是一个拟凝聚的 $\mathcal O_X$-模。若下列两个等价条件之一成立，则称 $M$ 在 $Y$ 上平坦：

1. 存在由开仿射集 $U_i=\operatorname{Spec}A_i\subseteq X$ 构成的覆盖，并且每个 $U_i$ 映到 $Y$ 中的开仿射集 $V_i=\operatorname{Spec}B_i\subseteq Y$，使得 $M(U_i)$ 是平坦的 $B_i$-模；
2. 对任意映到开仿射集 $V=\operatorname{Spec}B\subseteq Y$ 的开仿射集 $U=\operatorname{Spec}A\subseteq X$，$M(U)$ 都是平坦的 $B$-模。

**命题 16.2**：考虑概形的如下拉回图：
```tikz {embedFontCss=true}
\begin{tikzcd}
X' \arrow[r,"g'"] \arrow[d,"f'"'] & X \arrow[d,"f"] \\
Y' \arrow[r,"g"'] & Y
\end{tikzcd}
```
设 $f$ 是拟紧拟分离的，$M$ 在 $Y$ 上平坦，且 $Y=\operatorname{Spec}B$ 是仿射概形。则存在一个由平坦 $B$-模组成的有界复形 $N^\bullet$，它与 $g$ 无关，使得对所有 $g:Y'=\operatorname{Spec}B'\to Y$，$H^i(X',g'^*M)$ 都由
$$
N^\bullet\otimes_BB'
$$
计算。更精确地，在 $B$-模的导出范畴 $D(B)$ 中，有
$$
R\Gamma(X',g'^*M)\simeq N^\bullet\otimes_BB'。
$$

*证明*：为暂时避免从 Čech 上同调到层上同调的谱序列，先为简单起见假设 $f$ 是分离的。取 $X$ 的有限仿射开覆盖
$$
X=\bigcup_{i\in I}U_i，\qquad U_i=\operatorname{Spec}A_i，
$$
其中 $I$ 是有限集，并且对每个非空的 $J\subseteq I$，
$$
U_J=\bigcap_{i\in J}U_i
$$
是仿射的。于是可以用 Čech 上同调计算 $R\Gamma(X,M)$。定义
$$
N^\bullet=\check C^\bullet(\{U_i\},M)，
$$
其各项为
$$
N^k=\bigoplus_{J\subseteq I,\,|J|=k+1}M(U_J)。
$$
由假设，每个 $M(U_J)$ 都是平坦的 $B$-模。类似地，对任意 $g:Y'=\operatorname{Spec}B'\to Y$，有
$$
X'=\bigcup_{i\in I}U_i'，\qquad U_i'=U_i\times_Y Y'
$$
是由仿射开集组成的覆盖。因此，$R\Gamma(X',g'^*M)$ 由 Čech 复形 $\check C^\bullet(\{U_i'\},g'^*M)$ 计算，其各项为
$$
\bigoplus_{J\subseteq I,\,|J|=k+1}(g'^*M)(U_J')。
$$
由定理 15.7，每一项都有
$$
(g'^*M)(U_J')\simeq M(U_J)\otimes_BB'。
$$
所以
$$
\check C^\bullet(\{U_i'\},g'^*M)=N^\bullet\otimes_BB'。
$$
这就证明了命题。 $\square$

我们希望从上述命题中去掉“平坦”这个条件。

**引理 16.3**：设 $A$ 是一个环，$M^\bullet$、$N^\bullet$ 是由平坦 $A$-模组成的有界上复形，即对充分大的 $i$ 有 $M^i=N^i=0$。若 $f:M^\bullet\to N^\bullet$ 是拟同构，则对任意 $A$-模 $L$，映射
$$
f\otimes_AL:M^\bullet\otimes_AL\longrightarrow N^\bullet\otimes_AL
$$
也是拟同构。

**注 16.4**：关于这个引理，有几点观察。

1. 没有平坦性时结论不成立。例如取 $A=\mathbb Z$，并考虑复形之间的映射 $f:M^\bullet\to N^\bullet$：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large]
\cdots \arrow[r] & 0 \arrow[r] \arrow[d] & \mathbb Z \arrow[r,"\cdot 2"] \arrow[d] & \mathbb Z \arrow[r] \arrow[d] & 0 \arrow[r] \arrow[d] & \cdots \\
\cdots \arrow[r] & 0 \arrow[r] & 0 \arrow[r] & \mathbb Z/2 \arrow[r] & 0 \arrow[r] & \cdots
\end{tikzcd}
```
取 $L=\mathbb Z/2$，则得到映射 $f\otimes_AL$：
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large]
\cdots \arrow[r] & 0 \arrow[r] \arrow[d] & \mathbb Z/2 \arrow[r,"\cdot 2=0"] \arrow[d] & \mathbb Z/2 \arrow[r] \arrow[d] & 0 \arrow[r] \arrow[d] & \cdots \\
\cdots \arrow[r] & 0 \arrow[r] & 0 \arrow[r] & \mathbb Z/2 \arrow[r] & 0 \arrow[r] & \cdots
\end{tikzcd}
```
这显然不是拟同构。

2. 如果 $N^\bullet$ 是 $A$-模的有界上复形，那么可以选取一个拟同构 $f:M^\bullet\to N^\bullet$，其中 $M^\bullet$ 是由平坦 $A$-模组成的有界上复形。于是定义
$$
N^\bullet\otimes_A^{\mathrm L}L=M^\bullet\otimes_AL，
$$
它在导出范畴 $D(A)$ 中良定义。这个引理说明，只要 $M^\bullet$ 是“平坦”的，这个定义就与拟同构 $f$ 的选择无关。例如，当 $N^\bullet$ 是集中在零次、取值为某个 $A$-模 $N$ 的复形时，对所有 $i\ge0$，有
$$
\operatorname{Tor}_i^A(N,L)=H_i(N\otimes_A^{\mathrm L}L)，
$$
因为 $-\otimes_A^{\mathrm L}L$ 的左导出函子是齐次的。这里左导出函子采用同调编号。

这里所谓“平坦”替换，是一种偶尔可以在许多阿贝尔范畴的导出范畴中定义左导出函子的替换。

*引理 16.3 的证明*：回忆，若 $f:M^\bullet\to N^\bullet$ 是复形的映射，则可以定义复形 $C_f^\bullet$，其分量与微分为
$$
C_f^i=M^{i+1}\oplus N^i，\qquad d_{C_f}=\begin{pmatrix}-d_M&0\\-f&d_N\end{pmatrix}。
$$
它适合于短正合列
$$
0\longrightarrow N^\bullet\longrightarrow C_f^\bullet\longrightarrow M^\bullet[1]\longrightarrow0，
$$
从而给出上同调长正合列
$$
\cdots\longrightarrow H^i(N^\bullet)\longrightarrow H^i(C_f^\bullet)\longrightarrow H^{i+1}(M^\bullet)\xrightarrow{H^{i+1}(f)}H^{i+1}(N^\bullet)\longrightarrow\cdots。
$$
特别地，$f$ 是拟同构当且仅当 $C_f^\bullet$ 是无环的，即对所有 $i$ 都有 $H^i(C_f^\bullet)=0$。

注意到
$$
C_{f\otimes_AL}^\bullet=C_f^\bullet\otimes_AL，
$$
所以只需证明如下断言：若 $M^\bullet$ 是由平坦 $A$-模组成的有界上无环复形，则对任意 $A$-模 $L$，$M^\bullet\otimes_AL$ 仍然无环。

不妨设 $M^i=0$ 对所有 $i\ge1$ 成立。令
$$
Z^i=\ker(d^i:M^i\to M^{i+1}),\qquad B^i=\operatorname{im}(d^{i-1}:M^{i-1}\to M^i)\simeq Z^i。
$$
由于复形无环，$H^i=Z^i/B^i=0$，所以有正合列
$$
0\longrightarrow Z^i\longrightarrow M^i\longrightarrow B^{i+1}=Z^{i+1}\longrightarrow0。
$$
我们通过下降归纳证明所有 $Z^i$ 都是平坦的。对 $i\ge1$，$Z^i=0$，结论成立。归纳步骤使用下面的命题。

**命题 16.5**：若 $A$-模的短正合列
$$
0\longrightarrow M_1\longrightarrow M_2\longrightarrow M_3\longrightarrow0
$$
中 $M_2$ 和 $M_3$ 在 $A$ 上平坦，则 $M_1$ 在 $A$ 上平坦。

*命题 16.5 的证明*：利用
$$
\operatorname{Tor}_i^A(N,L)\simeq\operatorname{Tor}_i^A(L,N)，
$$
可知 $-\otimes_AM_1$ 正合，当且仅当对所有 $A$-模 $L$ 都有 $\operatorname{Tor}_1^A(L,M_1)=0$，也当且仅当 $\operatorname{Tor}_1^A(M_1,L)=0$。对命题中的短正合列施加 $\operatorname{Tor}_n^A(-,L)$ 的长正合列，得到正合列
$$
\cdots\longrightarrow\operatorname{Tor}_2^A(M_3,L)\longrightarrow\operatorname{Tor}_1^A(M_1,L)\longrightarrow\operatorname{Tor}_1^A(M_2,L)\longrightarrow\cdots。
$$
由定理 16.6 以及 $M_2$、$M_3$ 的平坦性，外侧两项为零。因此 $\operatorname{Tor}_1^A(M_1,L)=0$，从而 $M_1$ 平坦。 $\square$

回到引理 16.3 的证明。为了证明所有更高阶的 Tor 都消失，需要说明序列
$$
0\longrightarrow Z^i\otimes_AL\longrightarrow M^i\otimes_AL\longrightarrow Z^{i+1}\otimes_AL\longrightarrow0
$$
仍然正合。这样就有
$$
Z^i\otimes_AL=\ker(d^i\otimes_AL)=\operatorname{im}(d^{i-1}\otimes_AL)。
$$
由于归纳假设 $Z^{i+1}$ 平坦，$\operatorname{Tor}_1^A(Z^{i+1},L)=0$；而第一个映射不具有单射性的障碍正是这个 Tor 群。因此上述序列确实正合，从而 $M^\bullet\otimes_AL$ 无环，引理得证。 $\square$

引理 16.3 的证明由下面的定理完成。

**定理 16.6**：设 $A$ 是一个环，$M$、$N$ 是 $A$-模。回忆，$\operatorname{Tor}_i^A(-,N)$ 是函子 $M\mapsto M\otimes_AN$ 的第 $i$ 个左导出函子。存在自然同构
$$
\operatorname{Tor}_i^A(M,N)\simeq\operatorname{Tor}_i^A(N,M)。
$$

*证明*：取 $M$ 和 $N$ 的投射分解 $P^\bullet\to M$ 与 $Q^\bullet\to N$，并考虑双复形
$$
C^{p,q}=P^p\otimes_AQ^q。
$$
有两个谱序列计算 $C^{\bullet,\bullet}$ 的全复形的上同调。其中一个谱序列先沿水平方向计算上同调。由于每个 $Q^q$ 是投射的、从而是平坦的，函子 $-\otimes_AQ^q$ 正合，因此其 $E_0$ 页只有 $q=0$ 一列上的项 $M\otimes_AQ^p$。所以这个谱序列立即退化，并且得到
$$
\operatorname{Tor}_i^A(N,M)\simeq H^{-i}(\operatorname{Tot}C^{\bullet,\bullet})。
$$
从另一个谱序列出发，同理得到
$$
\operatorname{Tor}_i^A(M,N)\simeq H^{-i}(\operatorname{Tot}C^{\bullet,\bullet})，
$$
这就给出了所需结果。 $\square$

不用定理 16.6，应该也有一种漂亮的方法证明引理 16.3；不过引理 16.3 的证明很漂亮，而定理 16.6 本身也很有趣。

**注 16.7**：引理 16.3 是“导出函子（例如 $-\otimes_A^{\mathrm L}L$）可以用无环分解计算”这一断言的一个特殊情形。现在重新表述定理 15.7，从而得到一个完全导出的陈述。考虑本讲开头的设置：$Y'=\operatorname{Spec}B'$，$Y=\operatorname{Spec}B$，$M$ 是 $X$ 上在 $Y$ 上平坦的拟凝聚层。则有
$$
R\Gamma(X,M)\otimes_B^{\mathrm L}B'\simeq R\Gamma(X',g'^*M)。
$$

**定理 16.8**：设 $f:X\to Y=\operatorname{Spec}B$ 是一个紧合态射，$B$ 是诺特环，$M$ 是 $X$ 上在 $Y$ 上平坦的相干层。则 $R\Gamma(X,M)$ 可以由有限生成投射 $B$-模组成的复形 $N^\bullet$ 计算。此外，$N^\bullet$ 可以用于命题 16.2 的底变换，并且可以假设
$$
N^i=0\qquad\text{当 }i>\dim f=\sup_{y\in Y}\dim f^{-1}(y)。
$$

我们可以用稍微更漂亮的语言重新表述这个定理。

**定义 16.9**：设 $A$ 是一个环。若对象 $C\in D(A)$ 可以由有限生成投射 $A$-模组成的复形表示，则称 $C$ 是一个完美复形。

因此，上述定理就是说 $R\Gamma(X,M)$ 是一个 $B$-模的完美复形；并且该定理等价于下面的引理。

**引理 16.10**：设 $B$ 是诺特环，$N^\bullet$ 是一个有界（向两个方向都有界）的平坦 $B$-模复形，并且对所有 $i\in\mathbb Z$，$H^i(N^\bullet)$ 都是有限生成的。则 $N^\bullet\in D(B)$ 是一个完美复形。

我们将在下一讲证明这一点；现在先作一个观察。

**注 16.11**：可以计算得到，当 $i>\dim f$ 时
$$
H^i(X,M)=0。
$$
否则，取满足 $H^i(X,M)\ne0$ 的最大的 $i>\dim f$。取 $y\in Y$，使得 $H^i(X,M)$ 的某个非零截面在 $y$ 的支集内。于是有
$$
H^i(X,M)\otimes_Bk(y)=H^i(X_y,M_y)。
$$
由于 $-\otimes_Bk(y)$ 是右正合的，这将推出 $H^i(X_y,M_y)\ne0$，与
$$
i>\dim X_y\le\dim f
$$
矛盾。
