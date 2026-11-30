---
title: "代数几何 II 19：Ext 函子与 Serre 对偶的证明"
date: 2026-08-18
tags:
  - 数学
  - 代数几何
articleId: scholze-ag2-19
category: mathematics/algebraic-geometry/scholze-ag2
order: 19
---

# 19. Ext 函子与 Serre 对偶的证明

我们再次表述 Serre 对偶，这次去掉 $H^0(X,\mathcal O_X)\simeq k$ 的条件。今天将完整证明这个定理。

**定理 19.1（Serre 对偶 III）**：设 $k$ 是一个域，$X$ 是 $k$ 上维数为 $d$ 的光滑射影概形。存在迹映射
$$
\operatorname{tr}:H^d(X,\omega_X)\longrightarrow k，
$$
使得对 $X$ 上的每个相干层 $\xi$ 及 $0\le i\le d$，配对
$$
\operatorname{Ext}_X^i(\xi,\omega_X)\times H^{d-i}(X,\xi)\longrightarrow H^d(X,\omega_X)\longrightarrow k
$$
是完美的。

*定理 19.1 在 $X=\mathbb P_k^n$ 时的证明*：回忆短正合列
$$
0\longrightarrow\mathcal O_{\mathbb P_k^n}\longrightarrow\mathcal O(1)^{n+1}\longrightarrow\bigl(\Omega^1_{\mathbb P_k^n}\bigr)^\vee=T_{\mathbb P_k^n}\longrightarrow0，
$$
其中称 Kähler 微分层的对偶 $T_{\mathbb P_k^n}$ 为 $\mathbb P_k^n$ 的切丛。

取行列式（即取可能的最高外幂），得到
$$
\mathcal O(n+1)=\bigwedge^{n+1}(\mathcal O(1)^{n+1})=\bigwedge^1\mathcal O_{\mathbb P_k^n}\otimes\bigwedge^nT_{\mathbb P_k^n}=\omega_{\mathbb P_k^n}^{\vee}。
$$
这里使用了有限局部自由模的正合列的行列式具有乘法性，以及行列式与对偶可交换。上式明确说明
$$
\omega_{\mathbb P_k^n}=\mathcal O(-n-1)。
$$

回忆命题 13.3 中计算了 $m>0$ 时 $\mathcal O(-m)$ 的上同调。特别地，
$$
H^n(\mathbb P_k^n,\mathcal O(-n-1))=k\cdot x_0^{-1}\cdots x_n^{-1}\xrightarrow{\sim}k，
$$
这就是我们的迹映射。注意，$\omega_{\mathbb P_k^n}\simeq\mathcal O(-n-1)$ 的同构以及这个迹映射本身都不是典范的，但复合映射
$$
H^n(\mathbb P_k^n,\omega_{\mathbb P_k^n})\longrightarrow k
$$
是典范的。可以通过取 $H^n(\mathbb P_k^n,\omega_{\mathbb P_k^n})$ 的一个显式生成元看到这一点，例如在 Čech 复形中取
$$
\frac{x_0^n}{x_1\cdots x_n}\,d\left(\frac{x_1}{x_0}\right)\wedge\cdots\wedge d\left(\frac{x_n}{x_0}\right)，
$$
然后可以检验它与坐标变换无关。

由推论 18.3 的配对与这个迹映射，我们得到映射
$$
\operatorname{Ext}_{\mathbb P_k^n}^i(\xi,\omega_{\mathbb P_k^n})\longrightarrow H^{n-i}(\mathbb P_k^n,\xi)^\vee。
$$
我们断言，上述两边都可以看作从 $\mathbb P_k^n$ 上相干层的相反范畴到阿贝尔群的 $\delta$-函子。它们的零次函子分别是
$$
\operatorname{Ext}_{\mathbb P_k^n}^0(\xi,\omega_{\mathbb P_k^n})=\operatorname{Hom}(\xi,\omega_{\mathbb P_k^n})
$$
以及
$$
H^n(\mathbb P_k^n,\xi)^\vee。
$$
左边显然是 $\delta$-函子。对右边，由于对所有 $j>n$ 都有 $H^j(\mathbb P_k^n,\xi)=0$，且所有 $H^i(\mathbb P_k^n,\xi)$ 都是有限维 $k$-向量空间，取对偶 $V\mapsto V^\vee$ 是正合的。因此，给定 $\mathbb P_k^n$ 上相干层的短正合列
$$
0\longrightarrow\xi'\longrightarrow\xi\longrightarrow\xi''\longrightarrow0，
$$
我们得到长正合列
$$
0\longrightarrow H^n(\mathbb P_k^n,\xi'')^\vee\longrightarrow H^n(\mathbb P_k^n,\xi)^\vee\longrightarrow H^n(\mathbb P_k^n,\xi')^\vee\longrightarrow H^{n-1}(\mathbb P_k^n,\xi')^\vee\longrightarrow\cdots。
$$
这说明右边也是 $\delta$-函子。

为了证明这两个函子相同，只需检验它们在 $i=0$ 时相同，并且它们都是可消去的；这样它们就是泛的。先证明可消去性。对任意 $\xi$，取充分大的 $N$，可以找到满射
$$
\mathcal O(-N)^r\twoheadrightarrow\xi，
$$
从而
$$
\begin{aligned}
\operatorname{Ext}_{\mathbb P_k^n}^i(\mathcal O(-N)^r,\omega_{\mathbb P_k^n})
&\simeq\operatorname{Ext}_{\mathbb P_k^n}^i(\mathcal O_{\mathbb P_k^n},\omega_{\mathbb P_k^n}(N)^r)\\
&\simeq H^i(\mathbb P_k^n,\omega_{\mathbb P_k^n}(N)^r)。
\end{aligned}
$$
由命题 13.4 的计算或定理 15.2 的消失结论，当 $N$ 充分大时上述群对 $i>0$ 为零。因此左边是可消去的。对右边，我们需要 $i<n$ 时
$$
H^i(\mathbb P_k^n,\mathcal O(-N)^r)=0，
$$
这由直接计算得到（本质上与命题 13.3 的计算相同）。

为了证明这两个泛 $\delta$-函子在 $i=0$ 时相同，取正合列
$$
\mathcal O(-N_1)^{r_1}\longrightarrow\mathcal O(-N_0)^{r_0}\longrightarrow\xi\longrightarrow0。
$$
对这个序列施加函子 $\operatorname{Hom}(-,\omega_{\mathbb P_k^n})$，得到图
```tikz {embedFontCss=true}
\begin{tikzcd}[column sep=large]
0 \arrow[r] & \operatorname{Hom}(\xi,\omega_{\mathbb P_k^n}) \arrow[r] \arrow[d,"\varphi"] & \operatorname{Hom}(\mathcal O(-N_0)^{r_0},\omega_{\mathbb P_k^n}) \arrow[r] \arrow[d,"\psi"] & \operatorname{Hom}(\mathcal O(-N_1)^{r_1},\omega_{\mathbb P_k^n}) \arrow[d,"\eta"] \\
0 \arrow[r] & H^n(\mathbb P_k^n,\xi)^\vee \arrow[r] & H^n(\mathbb P_k^n,\mathcal O(-N_0)^{r_0})^\vee \arrow[r] & H^n(\mathbb P_k^n,\mathcal O(-N_1)^{r_1})^\vee
\end{tikzcd}
```
一旦 $\psi$ 和 $\eta$ 是同构，$\varphi$ 就是同构。因此问题归结为带扭曲层的情形。我们需要检验
$$
H^0(\mathbb P_k^n,\mathcal O(N-n-1))\times H^n(\mathbb P_k^n,\mathcal O(-N))=\operatorname{Hom}(\mathcal O(-N),\mathcal O(-n-1))\times H^n(\mathbb P_k^n,\mathcal O(-N))\longrightarrow k
$$
是一个完美配对。左边第一个因子的基为
$$
\prod_{i=0}^nx_i^{n_i},\qquad n_i\ge0，\qquad\sum n_i=N-n-1，
$$
另一个因子的基为
$$
\prod_{i=0}^nx_i^{n_i},\qquad n_i<0，\qquad\sum n_i=-N。
$$
这个配对通过将两个多项式相乘，[^校注-19-负指数]并取其中 $(x_0\cdots x_n)^{-1}$ 的系数给出，这是迹映射的定义。映射
$$
n_i\longmapsto-1-n_i
$$
将第一个因子的基映到对偶基，因此这是完美配对。 $\square$

一般情形需要使用局部化的 Ext，即 Ext 的层版本。

**定义 19.2**：设 $(X,\mathcal O_X)$ 是一个环化空间，$M$ 是一个 $\mathcal O_X$-模。定义
$$
\mathcal{E}xt_{\mathcal O_X}^i(M,-):\mathcal O_X\text{-Mod}\longrightarrow\mathcal O_X\text{-Mod}
$$
为函子 $\mathcal{H}om_{\mathcal O_X}(M,-)$ 的第 $i$ 个右导出函子。

**命题 19.3**：存在谱序列（Grothendieck 谱序列）
$$
E_2^{p,q}=H^p\bigl(X,\mathcal{E}xt_{\mathcal O_X}^q(M,N)\bigr)\Longrightarrow\operatorname{Ext}_X^{p+q}(M,N)。
$$

*证明*：对函子
$$
F=\mathcal{H}om_{\mathcal O_X}(M,-)，\qquad G=\Gamma(X,-)，
$$
使用 Grothendieck 谱序列，并注意到按定义
$$
\Gamma\bigl(X,\mathcal{H}om_{\mathcal O_X}(M,-)\bigr)=\operatorname{Hom}(M,-)。
$$
当然，还需要检验 $\mathcal{H}om_{\mathcal O_X}(M,-)$ 将内射层映到无环层；这由下面的引理得到。 $\square$

**引理 19.4**：设 $M$ 是一个 $\mathcal O_X$-模，$I$ 是一个内射的 $\mathcal O_X$-模，则 $\mathcal{H}om_{\mathcal O_X}(M,I)$ 是松层。

*证明*：对 $U\subseteq V$，需要检验映射是满射：
$$
\begin{aligned}
\mathcal{H}om_{\mathcal O_X}(M,I)(V)&\simeq\operatorname{Hom}(M|_V,I|_V)\\
&\longrightarrow\operatorname{Hom}(M|_U,I|_U)\simeq\mathcal{H}om_{\mathcal O_X}(M,I)(U)。
\end{aligned}
$$
令 $j_U:U\hookrightarrow X$、$j_V:V\hookrightarrow X$ 为包含。利用伴随，这个映射也可以写成
$$
\operatorname{Hom}(j_{V!}M|_V,I)\longrightarrow\operatorname{Hom}(j_{U!}M|_U,I)。
$$
有一个自然映射
$$
j_{U!}M|_U\longrightarrow j_{V!}M|_V，
$$
由茎上的直接检验可知它是单射。上述映射就是先对这个映射作前合成，再作限制。由于 $I$ 是内射对象，上述映射满射。 $\square$

对于概形，我们希望把层 Ext 与 Ext 联系起来；可以在仿射层面完成这件事。

**命题 19.5**：设 $X$ 是诺特概形，$M,N$ 是拟凝聚层，且 $M$ 相干。则 $\mathcal{E}xt_{\mathcal O_X}^i(M,N)$ 是拟凝聚层；若 $N$ 也相干，则它是相干层。此外，对每个开仿射子集 $U=\operatorname{Spec}A\subseteq X$，有
$$
\mathcal{E}xt_{\mathcal O_X}^i(M,N)|_U\simeq\widetilde{\operatorname{Ext}_A^i(M(U),N(U))}。
$$

可以将此与文献 [7] 中的例 17.4 比较。

*证明*：由 Ext 的定义，它与局部化相容，即对任意开集 $U\subseteq X$，有
$$
\mathcal{E}xt_{\mathcal O_X}^i(M,N)|_U=\mathcal{E}xt_{\mathcal O_U}^i(M|_U,N|_U)，
$$
因为内射分解的限制仍是内射的，而限制函子也是正合的。不妨设 $X=\operatorname{Spec}A$，$M=\widetilde{M_0}$，$N=\widetilde{N_0}$。

固定 $N_0$，则从相干层的相反阿贝尔范畴（这里 $X$ 是诺特的，所以这确实是阿贝尔范畴）到 $\mathcal O_X$-模范畴有两个 $\delta$-函子：
$$
M_0\longmapsto\widetilde{\operatorname{Ext}_A^i(M_0,N_0)}，
\qquad
\widetilde M_0\longmapsto\mathcal{E}xt_{\mathcal O_X}^i(\widetilde M_0,\widetilde N_0)。
$$
由文献 [7] 例 17.4，它们在 $i=0$ 时相同，因此只需检验两个函子都是可消去的。给定有限生成的 $A$-模 $M_0$，有满射 $A^n\twoheadrightarrow M_0$，所以只需令 $M_0=A^n$；由加性，进一步只需令 $M_0=A$。

由于 $A$ 是投射的 $A$-模，由命题 18.6，对所有 $i>0$ 有
$$
\operatorname{Ext}_A^i(A,N_0)=0。
$$
对另一个函子，有
$$
\mathcal{E}xt_{\mathcal O_X}^i(\mathcal O_X,\widetilde N_0)=0，
$$
因为它是函子
$$
N\longmapsto\mathcal{H}om_{\mathcal O_X}(\mathcal O_X,N)\simeq N
$$
的第 $i$ 个右导出函子，而这个函子是正合的。若 $N_0$ 相干，则 $N_0$ 有限生成。为了证明 Ext 层相干，回忆当 $A$ 是诺特环且 $M_0,N_0$ 是有限生成 $A$-模时，$\operatorname{Ext}_A^i(M_0,N_0)$ 对所有 $i\ge0$ 都是有限生成的。具体地，利用命题 18.6，可以在 $A$-模范畴中用投射分解计算 Ext，并且可以取每一项都是有限自由的投射分解。于是 $\operatorname{Hom}_A(P,N_0)$ 也是有限生成的，Ext 函子由这个有限生成 $A$-模复形的上同调计算，因而仍是有限生成的。 $\square$

回到 Serre 对偶的证明。暂时令 $i:X\hookrightarrow\mathbb P_k^n=P$ 是任意闭子概形（例如定理 19.1 中的 $X$），令 $\xi$ 是 $X$ 上的相干层。

**命题 19.6**：存在谱序列
$$
E_2^{p,q}=\operatorname{Ext}_X^p\bigl(\xi,\mathcal{E}xt_{\mathcal O_P}^q(i_*\mathcal O_X,\omega_P)\bigr)\Longrightarrow\operatorname{Ext}_P^{p+q}(i_*\xi,\omega_P)。
$$
这里有意省略了一些 $i_*$。

类似 $\operatorname{Ext}_X^p(\xi,?)$ 的对象应该出现在 $X$ 的 Serre 对偶中。因此，在证明了这个谱序列之后，我们还需要把问号明确识别为更理想的对象。这将在完成 Serre 对偶的证明后发生，但先处理眼前的问题。

*证明*：将 $\omega_P$ 换成任意 $\mathcal O_P$-模 $M$，同样有
$$
E_2^{p,q}=\operatorname{Ext}_X^p\bigl(\xi,\mathcal{E}xt_{\mathcal O_P}^q(i_*\mathcal O_X,M)\bigr)\Longrightarrow\operatorname{Ext}_P^{p+q}(i_*\xi,M)。
$$
这又是 Grothendieck 谱序列，来自 $p=q=0$ 时的等式
$$
\operatorname{Hom}_X\bigl(\xi,\mathcal{H}om_P(i_*\mathcal O_X,M)\bigr)=\operatorname{Hom}_P(i_*\xi,M)。\tag{19.7}
$$
这个等式成立，是因为
$$
\mathcal{H}om_P(i_*\mathcal O_X,M)\subseteq M=\mathcal{H}om_P(\mathcal O_P,M)，
$$
其中 $\mathcal O_P\twoheadrightarrow i_*\mathcal O_X$。这给出一个包含关系；反向包含关系来自于任意 $i_*\xi\to M$ 都经过子层 $i_*\mathcal O_X$，因为 $i_*\xi$ 是一个 $\mathcal O_X$-模。

仍需检验 Grothendieck 谱序列的“内射映到无环”条件，不过可以直接证明：如果 $I$ 是内射的 $\mathcal O_P$-模，则 $\mathcal{H}om_P(i_*\mathcal O_X,I)$ 是内射的 $\mathcal O_X$-模。由式 (19.7)，
$$
\operatorname{Hom}_X\bigl(\xi,\mathcal{H}om_P(i_*\mathcal O_X,I)\bigr)=\operatorname{Hom}_P(i_*\xi,I)，
$$
右边关于 $\xi$ 正合，因为 $i$ 是闭浸入且 $I$ 是内射对象。 $\square$

现在识别一个将给出 Serre 对偶的 Ext 项。

**命题 19.8**：设 $X$ 是域 $k$ 上的光滑射影概形，令 $r=n-d$，其中 $n$ 是 $X$ 嵌入的射影空间的维数，$d$ 是 $X$ 的维数。则
$$
\mathcal{E}xt_{\mathcal O_P}^q(i_*\mathcal O_X,\omega_P)\simeq
\begin{cases}
\omega_X,&q=r，\\
0,&\text{其他情形}。
\end{cases}
$$

*定理 19.1 的证明*：在这里，命题 19.6 的谱序列退化为简单同构
$$
\operatorname{Ext}_X^p(\xi,\omega_X)\simeq\operatorname{Ext}_P^{p+r}(i_*\xi,\omega_P)。
$$
特别地，取 $\xi=\mathcal O_X$、$p=d$，得到
$$
\begin{aligned}
\operatorname{tr}:H^d(X,\omega_X)&\simeq\operatorname{Ext}_X^d(\mathcal O_X,\omega_X)\\
&\simeq\operatorname{Ext}_P^{d+r=n}(i_*\mathcal O_X,\omega_P)\\
&\simeq H^0(P,i_*\mathcal O_X)^\vee\\
&\simeq H^0(X,\mathcal O_X)^\vee\longrightarrow k。
\end{aligned}
$$
上述复合中的第三个同构是 $P=\mathbb P_k^n$ 上已经证明的 Serre 对偶，最后一个映射是典范映射 $k\to H^0(X,\mathcal O_X)$ 的对偶。这就是我们的迹映射。

对一般的 $\xi$，当 $0\le i\le d$ 时，有
$$
\operatorname{Ext}_X^i(\xi,\omega_X)\simeq\operatorname{Ext}_P^{i+r}(i_*\xi,\omega_P)\simeq H^{n-i-r}(P,i_*\xi)^\vee\simeq H^{d-i}(X,\xi)^\vee。
$$
要检验这个同构确实来自上面定义的迹映射，需要进行一次很大的图表追逐。不过这应当是合理的，因为这个迹配对本质上是以和上面完美配对相同的方式定义的。 $\square$

**注 19.9**：更一般地，如果 $X$ 不光滑，但满足
$$
\mathcal{E}xt_{\mathcal O_P}^q(i_*\mathcal O_X,\omega_P)=0\qquad(q\ne r)，
$$
即仿照命题 19.8 的条件，那么令
$$
\omega_X^0=\mathcal{E}xt_{\mathcal O_P}^r(i_*\mathcal O_X,\omega_P)，
$$
这就是 $X$ 上的对偶化层，仍然有 Serre 对偶。存在迹映射
$$
\operatorname{tr}:H^d(X,\omega_X^0)\longrightarrow k，
$$
并且对任意相干层 $\xi$ 有完美配对
$$
\operatorname{Ext}_X^i(\xi,\omega_X^0)\times H^{d-i}(X,\xi)\xrightarrow{\operatorname{tr}}H^d(X,\omega_X^0)\longrightarrow k。
$$
证明本质上沿用上面的论证。这当且仅当 $X$ 是 Cohen–Macaulay 概形时发生；而 $\omega_X^0$ 是线丛当且仅当 $X$ 是 Gorenstein 概形。

*命题 19.8 的证明*：局部地，可以检验 $\mathcal{E}xt_{\mathcal O_P}^q(i_*\mathcal O_X,\omega_P)$ 在 $q\ne r$ 时为零，在 $q=r$ 时为线丛。因此不妨用 $\mathcal O_P$ 替换 $\omega_P$，并在小的仿射邻域 $X_0\subseteq X$、$P_0\subseteq P$ 上工作。它们组成如下交换拉回图：
```tikz {embedFontCss=true}
\begin{tikzcd}
\operatorname{Spec}A=X_0 \arrow[r] \arrow[d] & P_0=\operatorname{Spec}B \arrow[d,"f"] \\
\operatorname{Spec}A_0=\mathbb A_k^d \arrow[r,hook] & \mathbb A_k^n=\operatorname{Spec}B_0
\end{tikzcd}
```
其中选择 $f$ 使其为 étale，并且底部映射是前 $d$ 个坐标的包含。我们要计算 $\operatorname{Ext}_B^q(A,B)$，其中
$$
A=B\otimes_{B_0}A_0。
$$
由于 $f$ 是 étale，$B$ 在 $B_0$ 上平坦。因此
$$
\operatorname{Ext}_B^q(A,B)=\operatorname{Ext}_{B_0}^q(A_0,B_0)\otimes_{B_0}B。
$$
这是因为可以取 $A_0$ 关于 $B_0$ 的投射分解 $P_0^\bullet$，平坦性保证复形
$$
P^\bullet=P_0^\bullet\otimes_{B_0}B
$$
是 $A$ 的投射分解。又有
$$
\operatorname{Hom}_B(P^\bullet,B)=\operatorname{Hom}_{B_0}(P_0^\bullet,B_0)\otimes_{B_0}B，
$$
而 $B$ 在 $B_0$ 上平坦，所以 $-\otimes_{B_0}B$ 与上同调可交换。

于是只需计算
$$
\operatorname{Ext}_{k[X_1,\ldots,X_n]}^q\bigl(k[X_1,\ldots,X_d],k[X_1,\ldots,X_n]\bigr)
\simeq\operatorname{Ext}_{k[X_{d+1},\ldots,X_n]}^q\bigl(k,k[X_{d+1},\ldots,X_n]\bigr)\otimes_k k[X_1,\ldots,X_d]，
$$
其中同构来自类似的平坦底变换论证。这是一个显式计算，下面立即进行。

**引理 19.11**：设 $k$ 是一个域，则
$$
\operatorname{Ext}_{k[X_1,\ldots,X_r]}^q\bigl(k,k[X_1,\ldots,X_r]\bigr)=
\begin{cases}
0,&q\ne r，\\
k,&q=r。
\end{cases}
$$

*证明*：这个显式计算最好使用 Koszul 复形。它具有如下形式：
$$
\cdots\longrightarrow\bigoplus_{i_1<i_2}k[X_1,\ldots,X_r]\longrightarrow\bigoplus_i k[X_1,\ldots,X_r]\longrightarrow k[X_1,\ldots,X_r]\longrightarrow k\longrightarrow0。
$$
这是一个有限自由分解。各个映射都是交错和：每次省略一个基元素。例如当 $r=1$ 时，复形为
$$
0\longrightarrow k[x]\xrightarrow{\cdot x}k[x]\longrightarrow k\longrightarrow0，
$$
其中映射是乘以 $x$。当 $r=2$ 时，复形为
$$
0\longrightarrow k[X_1,X_2]\xrightarrow{(X_2,-X_1)}k[X_1,X_2]\oplus k[X_1,X_2]\xrightarrow{(X_1,X_2)}k[X_1,X_2]\longrightarrow k\longrightarrow0。
$$
对其施加 $\operatorname{Hom}_k(-,k[X_1,\ldots,X_r])$，再次得到一个类似 Koszul 的复形，其上同调集中在最高次数 $r$。我们将在下一讲更详细地讨论这一点；文献 [9] 第 4.5 章也有更多信息。 $\square$

[^校注-19-负指数]: 校注：原文第二组基底指数的和误写为 $N$；此处对应 $\mathcal O(-N)$ 的最高次上同调，故应为 $-N$。
